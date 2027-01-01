/**
 * ts-jest, except `TypegenSchemaValues<typeof config>` and `TypegenQueryResult<typeof query, Scope>`
 * become whatever sanity's typegen generates for them.
 *
 * Before ts-jest type checks a test file, we:
 * 1. find those types and the `const`s they refer to
 * 2. run only those `const`s (and whatever they use) to get the actual config and query
 * 3. run sanity's typegen on them
 * 4. swap in the generated types, in memory
 */
const { createHash } = require("node:crypto");
const { existsSync, readFileSync } = require("node:fs");
const path = require("node:path");

const { createTransformer } = require("ts-jest").default;
const ts = require("typescript");

const {
  getScopes,
  parseWithScope,
  typeEvaluateWithScope,
} = require("./scope.cjs");

const TYPE_NAMES = ["TypegenSchemaValues", "TypegenQueryResult"];

const usesTypegen = (source) =>
  TYPE_NAMES.some((name) => source.includes(name));

/** Finds the `const` that `name` refers to, looking outwards from `node` */
const findDeclaration = (name, node) => {
  for (let scope = node.parent; scope; scope = scope.parent) {
    if (ts.isBlock(scope) || ts.isSourceFile(scope)) {
      for (const statement of scope.statements) {
        if (ts.isVariableStatement(statement)) {
          const declaration = statement.declarationList.declarations.find(
            ({ name: declared }) =>
              ts.isIdentifier(declared) && declared.text === name
          );

          if (declaration) {
            return declaration;
          }
        }
      }
    }
  }

  return undefined;
};

/** Adds `declaration` to `found`, after every other `const` it uses */
const addWithDependencies = (declaration, found) => {
  if (found.has(declaration)) {
    return;
  }

  const dependencies = new Set();
  const visit = (node) => {
    if (ts.isIdentifier(node)) {
      const dependency = findDeclaration(node.text, node);

      if (dependency && dependency !== declaration) {
        dependencies.add(dependency);
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(declaration.initializer);
  dependencies.forEach((dependency) => addWithDependencies(dependency, found));
  found.add(declaration);
};

/** Runs only what's needed to get the values of each reference's `const`s */
const evaluate = (references, sourceFile) => {
  const imports = sourceFile.statements
    .filter((statement) => ts.isImportDeclaration(statement))
    .map((statement) => statement.getText(sourceFile));

  const values = references.map(({ declarations }) => {
    const found = new Set();

    declarations.forEach((declaration) =>
      addWithDependencies(declaration, found)
    );

    return [
      "(() => {",
      ...[...found].map(
        (declaration) => `const ${declaration.getText(sourceFile)};`
      ),
      `return [${declarations.map(({ name }) => name.text).join(", ")}];`,
      "})()",
    ].join("\n");
  });

  const { outputFiles } = require("esbuild").buildSync({
    bundle: true,
    external: ["sanity"],
    format: "cjs",
    logLevel: "silent",
    platform: "node",
    stdin: {
      contents: `${imports.join("\n")}\nexport default [${values.join(",\n")}];`,
      loader: "ts",
      resolveDir: path.dirname(sourceFile.fileName),
    },
    write: false,
  });

  const module = { exports: {} };

  // eslint-disable-next-line no-new-func -- It's the test file's own code
  new Function("module", "exports", "require", outputFiles[0].text)(
    module,
    module.exports,
    require
  );

  return module.exports.default;
};

/** Every type in `config`, including its plugins' */
const getTypes = ({ plugins = [], schema: { types = [] } = {} }) => [
  ...plugins.flatMap(getTypes),
  ...types,
];

/** sanity leaves invalid types out of the schema without saying so, we'd rather know */
const createValidSchema = (types) => {
  const { createSchema } = require("sanity");

  const schema = createSchema({ name: "default", types });

  const errors = schema._validation
    .flatMap(({ problems }) => problems)
    .filter(({ severity }) => severity === "error")
    .map(({ message }) => message);

  if (errors.length) {
    throw new Error(`Invalid schema: ${errors.join(" ")}`);
  }

  return schema;
};

/**
 * Runs the same functions `sanity schema extract` and `sanity typegen generate` run.
 *
 * These are internal to sanity, so this is the only function that should know about them.
 */
const generate = ({ config, query, scope }) => {
  const { TypeGenerator } = require("@sanity/codegen");
  const { extractSchema } = require("@sanity/schema/_internal");
  const { parse, typeEvaluate } = require("groq-js");
  const types = config && getTypes(config);
  const schema = !types
    ? []
    : extractSchema(createValidSchema(types), { enforceRequiredFields: true });

  const generator = new TypeGenerator(schema);
  // Without any schema, this generates invalid typescript
  const schemaTypes = schema.length ? generator.generateSchemaTypes() : "";

  const result =
    query !== undefined
      ? generator.generateTypeNodeTypes(
          "TypegenResult",
          scope
            ? typeEvaluateWithScope(query, scope)
            : typeEvaluate(parse(query), schema)
        )
      : [
          "export type TypegenResult = {",
          ...schema.map(({ name }, index) => {
            const alias = generator.generateTypeNodeTypes(
              `TypegenValue${index}`,
              { name, type: "inline" }
            );

            return `${JSON.stringify(name)}: ${alias.slice(alias.indexOf("=") + 1).replace(/;\s*$/, "")};`;
          }),
          "};",
        ].join("\n");

  return `${schemaTypes}\n${result}`;
};

/** typegen can generate the same key more than once (ie `{ 1: "a", 2: "b" }`), which isn't valid typescript */
const assertNoDuplicates = (generated) => {
  const visit = (node) => {
    if (ts.isTypeLiteralNode(node)) {
      const names = node.members.map(({ name }) => name?.getText());
      const duplicate = names.find(
        (name, index) => name !== undefined && names.indexOf(name) !== index
      );

      if (duplicate !== undefined) {
        throw new Error(`typegen generated duplicate keys: ${duplicate}`);
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(
    ts.createSourceFile("typegen.ts", generated, ts.ScriptTarget.Latest, true)
  );

  return generated;
};

/** Nothing equals a failure, so the test fails (or needs a `@ts-expect-error`) with the reason in it */
const generateOrFail = (values, key) => {
  try {
    return assertNoDuplicates(generate(values));
  } catch (error) {
    const failure = `{ [typegenFailed]: ${JSON.stringify(error.message)} }`;

    return `export type TypegenResult = ${key ? `{ ${key}${failure} }` : failure};`;
  }
};

/** typegen doesn't have a type for invalid queries. Ours is `never`. */
const isValidQuery = (query, scope) => {
  try {
    if (scope) {
      parseWithScope(query, scope);
    } else {
      require("groq-js").parse(query);
    }

    return true;
  } catch {
    return false;
  }
};

const findReferences = (sourceFile) => {
  const references = [];

  const visit = (node) => {
    if (
      ts.isTypeReferenceNode(node)
      && ts.isIdentifier(node.typeName)
      && TYPE_NAMES.includes(node.typeName.text)
    ) {
      const [value, scope] = node.typeArguments ?? [];

      const declarations = [value].map((argument) => {
        const declaration =
          ts.isTypeQueryNode(argument) && ts.isIdentifier(argument.exprName)
            ? findDeclaration(argument.exprName.text, node)
            : undefined;

        if (!declaration?.initializer) {
          const { line } = sourceFile.getLineAndCharacterOfPosition(
            argument.getStart(sourceFile)
          );

          throw new Error(
            `${sourceFile.fileName}:${line + 1} ${node.typeName.text} needs \`typeof\` a \`const\`, got \`${argument.getText(sourceFile)}\``
          );
        }

        return declaration;
      });

      references.push({ declarations, node, scope });
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);

  return references;
};

const addTypegen = (source, sourcePath) => {
  const sourceFile = ts.createSourceFile(
    sourcePath,
    source,
    ts.ScriptTarget.Latest,
    true
  );

  const references = findReferences(sourceFile);

  if (!references.length) {
    return source;
  }

  const values = evaluate(references, sourceFile);

  const scoped = references.filter(({ scope }) => scope);
  const scopes = !scoped.length
    ? []
    : getScopes(
        source,
        sourcePath,
        scoped.map(({ scope }) => scope.getStart(sourceFile))
      );

  const namespaces = references.map((reference, index) => {
    const { node } = reference;
    const [value] = values[index];
    const scope = scopes[scoped.indexOf(reference)];

    const isSchema = node.typeName.text === "TypegenSchemaValues";

    return `declare namespace Typegen${index} {\n${
      isSchema
        ? generateOrFail({ config: value }, "[name: string]: ")
        : isValidQuery(value, scope)
          ? generateOrFail({ query: value, scope })
          : "export type TypegenResult = never;"
    }\n}`;
  });

  // Backwards, so earlier positions stay correct. Everything generated goes at the end, so line numbers do too.
  const swapped = references.reduceRight((text, { node }, index) => {
    const original = text.slice(node.getStart(sourceFile), node.end);

    return [
      text.slice(0, node.getStart(sourceFile)),
      `Typegen${index}.TypegenResult`,
      original.replaceAll(/[^\n]/g, ""),
      text.slice(node.end),
    ].join("");
  }, source);

  // Both of us note what a reference refers to, but with different symbols. We use ours, so they're comparable.
  const generated = namespaces
    .join("\n")
    .replaceAll("[internalGroqTypeReferenceTo]?:", "[typegenReferenced]:");

  return [
    swapped,
    ...(generated.includes("typegenReferenced")
      ? [
          'import type { referenced as typegenReferenced } from "@sanity-typed/types/src/internal";',
        ]
      : []),
    "declare const typegenFailed: unique symbol;",
    generated,
  ].join("\n");
};

// jest caches by this, so upgrading typegen has to change it
const typegenVersion = [
  readFileSync(__filename, "utf8"),
  readFileSync(require.resolve("./scope.cjs"), "utf8"),
  ...["@sanity/codegen", "@sanity/schema", "groq-js", "sanity"].map(
    (name) =>
      JSON.parse(
        readFileSync(
          require.resolve
            .paths(name)
            .map((dir) => path.join(dir, name, "package.json"))
            .find((file) => existsSync(file)),
          "utf8"
        )
      ).version
  ),
].join("\n");

/** Returns the source ts-jest should type check */
const prepare = (source, sourcePath, { cacheFS }) => {
  if (!usesTypegen(source)) {
    return source;
  }

  const withTypegen = addTypegen(source, sourcePath);

  // The first time ts-jest sees a file, it type checks this rather than the source it's given
  cacheFS.set(sourcePath, withTypegen);

  return withTypegen;
};

module.exports = {
  createTransformer: (options) => {
    const tsJest = createTransformer(options);

    return {
      getCacheKey: (source, sourcePath, transformOptions) => {
        const key = tsJest.getCacheKey(source, sourcePath, transformOptions);

        return !usesTypegen(source)
          ? key
          : createHash("sha1").update(key).update(typegenVersion).digest("hex");
      },
      process: (source, sourcePath, transformOptions) =>
        tsJest.process(
          prepare(source, sourcePath, transformOptions),
          sourcePath,
          transformOptions
        ),
      // ts-jest only reports type errors in ESM through this, `process` silently ignores them
      processAsync: async (source, sourcePath, transformOptions) =>
        tsJest.processAsync(
          prepare(source, sourcePath, transformOptions),
          sourcePath,
          transformOptions
        ),
    };
  },
};
