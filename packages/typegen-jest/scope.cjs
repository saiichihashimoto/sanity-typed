/**
 * `typeEvaluate` only takes a schema, so there's no way to tell it about parameters, `this`, `^`, `before()`, etc.
 * However, what it runs does have scopes. So we turn the scope `ExecuteQuery` gets into the scope typegen would have,
 * then run the same evaluator with it.
 */
const path = require("node:path");

const ts = require("typescript");

/** groq-js doesn't export its evaluator but does publish its source */
const loadEvaluator = () => {
  const directory = path.join(
    path.dirname(require.resolve("groq-js")),
    "../src/typeEvaluator"
  );

  const { outputFiles } = require("esbuild").buildSync({
    bundle: true,
    format: "cjs",
    logLevel: "silent",
    platform: "node",
    stdin: {
      contents: `
        export { overrideTypeForNode, walk } from "./typeEvaluate";
        export { optimizeUnions } from "./optimizations";
        export { Context, Scope } from "./scope";
      `,
      loader: "ts",
      resolveDir: directory,
    },
    write: false,
  });

  const module = { exports: {} };

  // eslint-disable-next-line no-new-func -- It's groq-js's own code
  new Function("module", "exports", "require", outputFiles[0].text)(
    module,
    module.exports,
    require
  );

  return module.exports;
};

let evaluator;

const getEvaluator = () => {
  evaluator ??= loadEvaluator();

  return evaluator;
};

// Everything but the test files themselves is shared between them
const libraryFiles = new Map();

/** Type checks `source`, only as much as we ask of it */
const createChecker = (source, sourcePath) => {
  const configPath = ts.findConfigFile(
    path.dirname(sourcePath),
    ts.sys.fileExists
  );
  const { options } = ts.parseJsonConfigFileContent(
    ts.readConfigFile(configPath, ts.sys.readFile).config,
    { ...ts.sys, readDirectory: () => [] },
    path.dirname(configPath)
  );
  const host = ts.createCompilerHost(options, true);
  const { getSourceFile } = host;

  host.getSourceFile = (fileName, languageVersion, ...rest) => {
    if (path.resolve(fileName) === path.resolve(sourcePath)) {
      return ts.createSourceFile(fileName, source, languageVersion, true);
    }

    if (!libraryFiles.has(fileName)) {
      libraryFiles.set(
        fileName,
        getSourceFile(fileName, languageVersion, ...rest)
      );
    }

    return libraryFiles.get(fileName);
  };

  const program = ts.createProgram([sourcePath], options, host);

  return {
    checker: program.getTypeChecker(),
    sourceFile: program.getSourceFile(sourcePath),
  };
};

const unknown = { type: "unknown" };

const union = (of) => (of.length === 1 ? of[0] : { of, type: "union" });

const literalOf = (node) => (node?.type === "string" ? node.value : undefined);

/** Turns typescript types into groq-js types */
const createToTypeNode = (checker) => {
  const getProperty = (type, name) => {
    const property = checker.getPropertyOfType(type, name);

    return property && checker.getTypeOfSymbol(property);
  };

  // typegen can't inline recursive types, so those are unknown from where they repeat
  const ancestors = new Set();

  const objectToTypeNode = (type) => {
    if (ancestors.has(type)) {
      return unknown;
    }

    ancestors.add(type);

    try {
      return toObjectTypeNode(type);
    } finally {
      ancestors.delete(type);
    }
  };

  const toObjectTypeNode = (type) => {
    // groq-js gives both of these as strings
    if (["DateTime", "Path"].includes(type.symbol?.name)) {
      return { type: "string" };
    }

    if (
      type.getCallSignatures().length
      || checker.getIndexInfosOfType(type).length
    ) {
      return unknown;
    }

    const properties = checker.getPropertiesOfType(type);

    const attributes = Object.fromEntries(
      properties
        .filter(({ escapedName }) => !`${escapedName}`.startsWith("__@"))
        .map((property) => {
          const propertyType = checker.getTypeOfSymbol(property);
          // eslint-disable-next-line no-bitwise -- It's how typescript's flags work
          const optional = Boolean(property.flags & ts.SymbolFlags.Optional);

          return [
            property.name,
            {
              ...(optional ? { optional } : {}),
              type: "objectAttribute",
              value: toTypeNode(
                optional ? removeUndefined(propertyType) : propertyType
              ),
            },
          ];
        })
    );

    const referenced = properties.find(({ escapedName }) =>
      `${escapedName}`.startsWith("__@referenced@")
    );

    if (!referenced) {
      return { attributes, type: "object" };
    }

    const referencedNode = toTypeNode(checker.getTypeOfSymbol(referenced));

    return union(
      (referencedNode.type === "union" ? referencedNode.of : [referencedNode])
        .map(literalOf)
        .map((dereferencesTo) => ({
          attributes,
          type: "object",
          ...(dereferencesTo === undefined ? {} : { dereferencesTo }),
        }))
    );
  };

  const removeUndefined = (type) =>
    !type.isUnion()
      ? type
      : type.types.filter(
          // eslint-disable-next-line no-bitwise -- It's how typescript's flags work
          ({ flags }) => !(flags & ts.TypeFlags.Undefined)
        );

  /** An array of types is a union */
  const toTypeNode = (type) => {
    if (Array.isArray(type) || type.isUnion()) {
      const nodes = (Array.isArray(type) ? type : type.types).map((member) =>
        toTypeNode(member)
      );
      const booleans = nodes.filter((node) => node.type === "boolean");

      return union(
        booleans.length < 2
          ? nodes
          : [
              ...nodes.filter((node) => node.type !== "boolean"),
              { type: "boolean" },
            ]
      );
    }

    const is = (flag) =>
      // eslint-disable-next-line no-bitwise -- It's how typescript's flags work
      Boolean(type.flags & flag);

    if (is(ts.TypeFlags.Never)) {
      return union([]);
    }

    if (is(ts.TypeFlags.Null | ts.TypeFlags.Undefined)) {
      return { type: "null" };
    }

    if (is(ts.TypeFlags.StringLiteral)) {
      return { type: "string", value: type.value };
    }

    if (is(ts.TypeFlags.NumberLiteral)) {
      return { type: "number", value: type.value };
    }

    if (is(ts.TypeFlags.BooleanLiteral)) {
      return { type: "boolean", value: checker.typeToString(type) === "true" };
    }

    if (is(ts.TypeFlags.StringLike)) {
      return { type: "string" };
    }

    if (is(ts.TypeFlags.NumberLike)) {
      return { type: "number" };
    }

    if (is(ts.TypeFlags.BooleanLike)) {
      return { type: "boolean" };
    }

    if (checker.isArrayType(type) || checker.isTupleType(type)) {
      return {
        of: toTypeNode([...checker.getTypeArguments(type)]),
        type: "array",
      };
    }

    return is(ts.TypeFlags.Object | ts.TypeFlags.Intersection)
      ? objectToTypeNode(type)
      : unknown;
  };

  return { getProperty, toTypeNode };
};

const attributeOf = (node, name) => node.attributes?.[name]?.value;

/** Without `referenced`, we can still tell what a reference refers to if its `_ref` is an `_id` in the dataset */
const withDereferences = (node, documents) => {
  if (node.type === "array") {
    return { ...node, of: withDereferences(node.of, documents) };
  }

  if (node.type === "union") {
    return {
      ...node,
      of: node.of.map((member) => withDereferences(member, documents)),
    };
  }

  if (node.type !== "object") {
    return node;
  }

  const ref = literalOf(attributeOf(node, "_ref"));
  const document =
    ref !== undefined && node.dereferencesTo === undefined
      ? documents.find(
          ({ attributes }) => literalOf(attributes._id?.value) === ref
        )
      : undefined;

  return {
    ...node,
    ...(document ? { dereferencesTo: document.name } : {}),
    attributes: Object.fromEntries(
      Object.entries(node.attributes).map(([name, attribute]) => [
        name,
        { ...attribute, value: withDereferences(attribute.value, documents) },
      ])
    ),
  };
};

/** Turns the type of a `Scope` into everything typegen needs to know about it */
const toScope = (type, checker) => {
  const { getProperty, toTypeNode } = createToTypeNode(checker);

  const context = getProperty(type, "context");
  const delta = getProperty(context, "delta");
  const parameters = getProperty(context, "parameters");

  const dataset = toTypeNode(getProperty(context, "dataset"));
  const members =
    dataset.type !== "array"
      ? []
      : dataset.of.type === "union"
        ? dataset.of.of
        : [dataset.of];
  const documents = members.flatMap(({ attributes, type: memberType }) => {
    const name = literalOf(attributes?._type?.value);

    return memberType === "object" && name !== undefined
      ? [{ attributes, name, type: "document" }]
      : [];
  });

  const dereferenced = (node) => withDereferences(node, documents);

  const parentsOf = (scopeType) => {
    const parent = getProperty(scopeType, "parent");

    // Defaults to `Scope | null`, which means we weren't given any
    return [
      dereferenced(toTypeNode(getProperty(scopeType, "this"))),
      ...(parent.isUnion() || !checker.getPropertyOfType(parent, "this")
        ? []
        : parentsOf(parent)),
    ];
  };

  return {
    dataset: dereferenced(dataset),
    delta: {
      after: dereferenced(toTypeNode(getProperty(delta, "after"))),
      before: dereferenced(toTypeNode(getProperty(delta, "before"))),
    },
    documents: documents.map(dereferencedDocument(dereferenced)),
    parameters: Object.fromEntries(
      checker.getIndexInfosOfType(parameters).length
        ? []
        : checker
            .getPropertiesOfType(parameters)
            .map(({ name }) => [
              name,
              dereferenced(toTypeNode(getProperty(parameters, name))),
            ])
    ),
    // From the innermost out
    thises: parentsOf(type),
  };
};

const dereferencedDocument = (dereferenced) => (document) => ({
  ...document,
  attributes: dereferenced({ ...document, type: "object" }).attributes,
});

/** Gets the scopes that `positions` are at, in `source` */
const getScopes = (source, sourcePath, positions) => {
  const { checker, sourceFile } = createChecker(source, sourcePath);

  const findTypeNode = (node, position) =>
    ts.isTypeNode(node) && node.getStart(sourceFile) === position
      ? node
      : ts.forEachChild(node, (child) =>
          child.pos <= position && position < child.end
            ? findTypeNode(child, position)
            : undefined
        );

  return positions.map((position) =>
    toScope(
      checker.getTypeFromTypeNode(findTypeNode(sourceFile, position)),
      checker
    )
  );
};

const forEachNode = (node, callback) => {
  if (Array.isArray(node)) {
    node.forEach((child) => forEachNode(child, callback));
  } else if (node && typeof node === "object") {
    callback(node);
    Object.values(node).forEach((child) => forEachNode(child, callback));
  }
};

const isGiven = ({ type }) => type !== "unknown";

/** `parse`, as it would be called for `scope` */
const parseWithScope = (query, { delta, parameters }) => {
  const { parse } = require("groq-js");

  const options =
    isGiven(delta.after) || isGiven(delta.before) ? { mode: "delta" } : {};

  try {
    return parse(query, options);
  } catch {
    // Some syntax, ie slices, only allows parameters when it knows their values
    const params = Object.fromEntries(
      Object.entries(parameters)
        .filter(([, node]) => node.value !== undefined)
        .map(([name, { value }]) => [name, value])
    );

    return parse(query, { ...options, params });
  }
};

/** `typeEvaluate`, except with `scope` */
const typeEvaluateWithScope = (query, scope) => {
  const { Context, Scope, optimizeUnions, overrideTypeForNode, walk } =
    getEvaluator();
  const { dataset, delta, documents, parameters, thises } = scope;

  const tree = parseWithScope(query, scope);

  forEachNode(tree, (node) => {
    const type =
      node.type === "Everything"
        ? dataset
        : node.type === "Parameter"
          ? parameters[node.name]
          : node.type === "Context"
            ? delta[node.key]
            : undefined;

    if (type && isGiven(type)) {
      overrideTypeForNode(node, type);
    }
  });

  const context = new Context(documents);

  const evaluationScope = thises.reduceRight(
    // typegen's own root doesn't have a value
    (parent, node) =>
      new Scope(!parent && node.type === "null" ? [] : [node], parent, context),
    undefined
  );

  return optimizeUnions(walk({ node: tree, scope: evaluationScope }));
};

module.exports = { getScopes, parseWithScope, typeEvaluateWithScope };
