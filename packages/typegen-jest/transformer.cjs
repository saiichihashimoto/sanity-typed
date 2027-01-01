/**
 * ts-jest, except `TypegenSchemaValues<typeof config>` and `TypegenQueryResult<typeof query, typeof config>`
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

/**
 * Runs the same functions `sanity schema extract` and `sanity typegen generate` run.
 *
 * These are internal to sanity, so this is the only function that should know about them.
 */
const generate = ({ config, query }) => {
  const { TypeGenerator } = require("@sanity/codegen");
  const { extractSchema } = require("@sanity/schema/_internal");
  const { parse, typeEvaluate } = require("groq-js");
  const { createSchema } = require("sanity");

  if (config && !Array.isArray(config.schema?.types)) {
    throw new Error("only configs with a `schema.types` array are supported");
  }

  const schema = !config
    ? []
    : extractSchema(
        createSchema({ name: "default", types: config.schema.types }),
        { enforceRequiredFields: true }
      );

  const generator = new TypeGenerator(schema);
  // Without any schema, this generates invalid typescript
  const schemaTypes = schema.length ? generator.generateSchemaTypes() : "";

  const result =
    query !== undefined
      ? generator.generateTypeNodeTypes(
          "TypegenResult",
          typeEvaluate(parse(query), schema)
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

const findReferences = (sourceFile) => {
  const references = [];

  const visit = (node) => {
    if (
      ts.isTypeReferenceNode(node)
      && ts.isIdentifier(node.typeName)
      && TYPE_NAMES.includes(node.typeName.text)
    ) {
      const declarations = (node.typeArguments ?? []).map((argument) => {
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

      references.push({ declarations, node });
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

  const namespaces = references.map(({ node }, index) => {
    const [first, second] = values[index];

    return `declare namespace Typegen${index} {\n${generate(
      node.typeName.text === "TypegenSchemaValues"
        ? { config: first }
        : { config: second, query: first }
    )}\n}`;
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

  return [
    swapped,
    "declare const internalGroqTypeReferenceTo: unique symbol;",
    ...namespaces,
  ].join("\n");
};

// jest caches by this, so upgrading typegen has to change it
const typegenVersion = [
  readFileSync(__filename, "utf8"),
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
