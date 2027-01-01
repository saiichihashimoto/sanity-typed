import { describe, expect, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";
import { evaluate, parse } from "groq-js";
import type { WritableDeep } from "type-fest";

import type { TypegenQueryResult } from "@sanity-typed/typegen-jest";

import type { ExecuteQuery, Parse } from ".";
import type { ScopeFromPartialScope } from "./internal";
import { repeat } from "./test-utils";

describe("base case", () => {
  it('""', async () => {
    const query = "";

    expect(() => parse(query)).toThrow(
      "Syntax error in GROQ query at position 0"
    );
    expectType<Parse<typeof query>>().toStrictEqual<never>();

    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });
});

describe("data types", () => {
  it("null", async () => {
    const query = "null";

    const tree = parse(query);

    const expectedTree = { type: "Value", value: null } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = null;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("true", async () => {
    const query = "true";

    const tree = parse(query);

    const expectedTree = { type: "Value", value: true } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = true as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("false", async () => {
    const query = "false";

    const tree = parse(query);

    const expectedTree = { type: "Value", value: false } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = false as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("5.6", async () => {
    const query = "5.6";

    const tree = parse(query);

    const expectedTree = { type: "Value", value: 5.6 } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = 5.6 as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it(".6", async () => {
    const query = ".6";

    expect(() => parse(query)).toThrow(
      "Syntax error in GROQ query at position 0"
    );
    expectType<Parse<typeof query>>().toStrictEqual<never>();

    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('"double quoted string"', async () => {
    const query = '"double quoted string"';

    const tree = parse(query);

    const expectedTree = {
      type: "Value",
      value: "double quoted string",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = "double quoted string";

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('"double\\" \\"quoted\\" \\"string\\""', async () => {
    const query = '"double\\" \\"quoted\\" \\"string\\""';

    const tree = parse(query);

    const expectedTree = {
      type: "Value",
      value: 'double" "quoted" "string"',
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = 'double" "quoted" "string"' as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('"double" "quoted" "string"', async () => {
    const query = '"double" "quoted" "string"';

    expect(() => parse(query)).toThrow(
      "Syntax error in GROQ query at position 8"
    );
    expectType<Parse<typeof query>>().toStrictEqual<never>();

    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("'single quoted string'", async () => {
    const query = "'single quoted string'";

    const tree = parse(query);

    const expectedTree = {
      type: "Value",
      value: "single quoted string",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = "single quoted string";

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("'single\\' \\'quoted\\' \\'string'", async () => {
    const query = "'single\\' \\'quoted\\' \\'string'";

    const tree = parse(query);

    const expectedTree = {
      type: "Value",
      value: "single' 'quoted' 'string",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = "single' 'quoted' 'string";

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("'single' 'quoted' 'string'", async () => {
    const query = "'single' 'quoted' 'string'";

    expect(() => parse(query)).toThrow(
      "Syntax error in GROQ query at position 8"
    );
    expectType<Parse<typeof query>>().toStrictEqual<never>();

    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("[]", async () => {
    const query = "[]";

    const tree = parse(query);

    const expectedTree = { elements: [], type: "Array" } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it("[true]", async () => {
    const query = "[true]";

    const tree = parse(query);

    const expectedTree = {
      elements: [
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: true },
        },
      ],
      type: "Array",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [true] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it("[true,]", async () => {
    const query = "[true,]";

    const tree = parse(query);

    const expectedTree = {
      elements: [
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: true },
        },
      ],
      type: "Array",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [true] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it("[true,false]", async () => {
    const query = "[true,false]";

    const tree = parse(query);

    const expectedTree = {
      elements: [
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: true },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: false },
        },
      ],
      type: "Array",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [true, false] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it("[1,[]", async () => {
    const query = "[1,[]";

    expect(() => parse(query)).toThrow(
      "Syntax error in GROQ query at position 5"
    );
    expectType<Parse<typeof query>>().toStrictEqual<never>();

    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("[null,true,false,5.6,\"double quoted string\",'single quoted string']", async () => {
    const query =
      "[null,true,false,5.6,\"double quoted string\",'single quoted string']";

    const tree = parse(query);

    const expectedTree = {
      elements: [
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: null },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: true },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: false },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: 5.6 },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: "double quoted string" },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: { type: "Value", value: "single quoted string" },
        },
      ],
      type: "Array",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [
      null,
      true,
      false,
      5.6,
      "double quoted string",
      "single quoted string",
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it("[...[null]]", async () => {
    const query = "[...[null]]";

    const tree = parse(query);

    const expectedTree = {
      elements: [
        {
          isSplat: true,
          type: "ArrayElement",
          value: {
            elements: [
              {
                isSplat: false,
                type: "ArrayElement",
                value: { type: "Value", value: null },
              },
            ],
            type: "Array",
          },
        },
      ],
      type: "Array",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [null] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen infers null[][], but it's actually [null]
      TypegenQueryResult<typeof query>
    >();
  });

  it("[[null,null],[null,null]]", async () => {
    const query = "[[null,null],[null,null]]";

    const tree = parse(query);

    const expectedTree = {
      elements: [
        {
          isSplat: false,
          type: "ArrayElement",
          value: {
            elements: [
              {
                isSplat: false,
                type: "ArrayElement",
                value: { type: "Value", value: null },
              },
              {
                isSplat: false,
                type: "ArrayElement",
                value: { type: "Value", value: null },
              },
            ],
            type: "Array",
          },
        },
        {
          isSplat: false,
          type: "ArrayElement",
          value: {
            elements: [
              {
                isSplat: false,
                type: "ArrayElement",
                value: { type: "Value", value: null },
              },
              {
                isSplat: false,
                type: "ArrayElement",
                value: { type: "Value", value: null },
              },
            ],
            type: "Array",
          },
        },
      ],
      type: "Array",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>()
      // TODO https://github.com/saiichihashimoto/sanity-typed/issues/339
      .toBeAssignableTo<WritableDeep<typeof expectedTree>>();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [
      [null, null],
      [null, null],
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it("{}", async () => {
    const query = "{}";

    const tree = parse(query);

    const expectedTree = { attributes: [], type: "Object" } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = {} as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('{"foo":"bar"}', async () => {
    const query = '{"foo":"bar"}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          name: "foo",
          type: "ObjectAttributeValue",
          value: { type: "Value", value: "bar" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('{"foo":"bar",}', async () => {
    const query = '{"foo":"bar",}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          name: "foo",
          type: "ObjectAttributeValue",
          value: { type: "Value", value: "bar" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('{"foo":"bar","baz":"qux"}', async () => {
    const query = '{"foo":"bar","baz":"qux"}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          name: "foo",
          type: "ObjectAttributeValue",
          value: { type: "Value", value: "bar" },
        },
        {
          name: "baz",
          type: "ObjectAttributeValue",
          value: { type: "Value", value: "qux" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { baz: "qux", foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("{foo}", async () => {
    const query = "{foo}";

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          name: "foo",
          type: "ObjectAttributeValue",
          value: { name: "foo", type: "AccessAttribute" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: "bar" } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it("{foo,}", async () => {
    const query = "{foo,}";

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          name: "foo",
          type: "ObjectAttributeValue",
          value: { name: "foo", type: "AccessAttribute" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: "bar" } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it("{foo,baz}", async () => {
    const query = "{foo,baz}";

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          name: "foo",
          type: "ObjectAttributeValue",
          value: { name: "foo", type: "AccessAttribute" },
        },
        {
          name: "baz",
          type: "ObjectAttributeValue",
          value: { name: "baz", type: "AccessAttribute" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { baz: "qux", foo: "bar" } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = { baz: "qux", foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it('{...{"foo":"bar"}}', async () => {
    const query = '{...{"foo":"bar"}}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          type: "ObjectSplat",
          value: {
            attributes: [
              {
                name: "foo",
                type: "ObjectAttributeValue",
                value: { type: "Value", value: "bar" },
              },
            ],
            type: "Object",
          },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('{...{"foo":"bar"},}', async () => {
    const query = '{...{"foo":"bar"},}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          type: "ObjectSplat",
          value: {
            attributes: [
              {
                name: "foo",
                type: "ObjectAttributeValue",
                value: { type: "Value", value: "bar" },
              },
            ],
            type: "Object",
          },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('{...{"foo":"bar"},...{"baz":"qux"}}', async () => {
    const query = '{...{"foo":"bar"},...{"baz":"qux"}}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        {
          type: "ObjectSplat",
          value: {
            attributes: [
              {
                name: "foo",
                type: "ObjectAttributeValue",
                value: { type: "Value", value: "bar" },
              },
            ],
            type: "Object",
          },
        },
        {
          type: "ObjectSplat",
          value: {
            attributes: [
              {
                name: "baz",
                type: "ObjectAttributeValue",
                value: { type: "Value", value: "qux" },
              },
            ],
            type: "Object",
          },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { foo: "bar", baz: "qux" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("{...}", async () => {
    const query = "{...}";

    const tree = parse(query);

    const expectedTree = {
      attributes: [{ type: "ObjectSplat", value: { type: "This" } }],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: "bar" } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it("{...,}", async () => {
    const query = "{...,}";

    const tree = parse(query);

    const expectedTree = {
      attributes: [{ type: "ObjectSplat", value: { type: "This" } }],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: "bar" } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = { foo: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it('{...,"baz":"qux"}', async () => {
    const query = '{...,"baz":"qux"}';

    const tree = parse(query);

    const expectedTree = {
      attributes: [
        { type: "ObjectSplat", value: { type: "This" } },
        {
          name: "baz",
          type: "ObjectAttributeValue",
          value: { type: "Value", value: "qux" },
        },
      ],
      type: "Object",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: "bar" } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = { foo: "bar", baz: "qux" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it("array with many elements", () => {
    const query = `[${repeat("a#", ",", 50)}]` as const;

    expect(parse(query)).toHaveProperty("elements.length", 50);
    expectType<Parse<typeof query>["elements"]["length"]>().toStrictEqual<50>();
  });

  it("object with many attribute accesses", () => {
    const query = `*{${repeat('"f#":o.a#', ",", 50)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("object with many dereferences", () => {
    const query = `*{${repeat('"f#":o.a#->name', ",", 25)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 25);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<25>();
  });

  it("object with many projections", () => {
    const query = `*{${repeat('"f#":a#{b}', ",", 50)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("object with many operators", () => {
    const query = `*{${repeat('"f#":a==b#', ",", 50)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("string with many escaped quotes", () => {
    const query = `"${repeat('\\"', "", 50)}"` as const;

    expect(parse(query)).toHaveProperty("type", "Value");
    expectType<Parse<typeof query>["type"]>().toStrictEqual<"Value">();
  });
});
