import { describe, expect, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";
import { evaluate, parse } from "groq-js";
import type { WritableDeep } from "type-fest";

import type { TypegenQueryResult } from "@sanity-typed/typegen-jest";
import type { ReferenceValue } from "@sanity-typed/types";

import type { ExecuteQuery, Parse } from ".";
import type {
  ScopeFromPartialContext,
  ScopeFromPartialScope,
} from "./internal";
import { repeat } from "./test-utils";

describe("traversal operators", () => {
  it("foo.bar", async () => {
    const query = "foo.bar";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      name: "bar",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: { bar: "bar" } } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = "bar";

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

  it("foo.bar (with optional object)", async () => {
    const query = "foo.bar";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      name: "bar",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = {} as { foo?: { bar: string } };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = null as string | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("foo.bar (with nullable object)", async () => {
    const query = "foo.bar";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      name: "bar",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: null } as { foo: { bar: string } | null };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = null as string | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("foo.bar (with union of objects)", async () => {
    const query = "foo.bar";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      name: "bar",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: { bar: "a" } } as {
      foo: { bar: string } | { baz: number };
    };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = "a" as string | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("foo.bar.baz", async () => {
    const query = "foo.bar.baz";

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { name: "foo", type: "AccessAttribute" },
        name: "bar",
        type: "AccessAttribute",
      },
      name: "baz",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: { bar: { baz: "baz" } } } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = "baz";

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

  it('foo["bar"]', async () => {
    const query = 'foo["bar"]';

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      name: "bar",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: { bar: "bar" } } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = "bar";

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

  it('foo["bar"]["baz"]', async () => {
    const query = 'foo["bar"]["baz"]';

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { name: "foo", type: "AccessAttribute" },
        name: "bar",
        type: "AccessAttribute",
      },
      name: "baz",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: { bar: { baz: "baz" } } } as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = "baz";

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

  it("*.key", async () => {
    const query = "*.key";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      expr: { base: { type: "This" }, name: "key", type: "AccessAttribute" },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ key: "foo" }, { key: "bar" }] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = ["foo", "bar"] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it('*["key"]', async () => {
    const query = '*["key"]';

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      expr: { base: { type: "This" }, name: "key", type: "AccessAttribute" },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ key: "foo" }, { key: "bar" }] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = ["foo", "bar"] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("[true,false][1]", async () => {
    const query = "[true,false][1]";

    const tree = parse(query);

    const expectedTree = {
      base: {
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
      },
      index: 1,
      type: "AccessElement",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = false;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen infers boolean | null
      TypegenQueryResult<typeof query>
    >();
  });

  it("*[1]", async () => {
    const query = "*[1]";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      index: 1,
      type: "AccessElement",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "foo" }, { _type: "bar" }] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = { _type: "bar" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("*[1] (unclear dataset)", async () => {
    const query = "*[1]";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      index: 1,
      type: "AccessElement",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "foo" as const }, { _type: "bar" as const }];

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = { _type: "bar" } as (typeof dataset)[number] | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("[[[5]]][0][0][0]", async () => {
    const query = "[[[5]]][0][0][0]";

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: {
          base: {
            elements: [
              {
                isSplat: false,
                type: "ArrayElement",
                value: {
                  elements: [
                    {
                      isSplat: false,
                      type: "ArrayElement",
                      value: {
                        elements: [
                          {
                            isSplat: false,
                            type: "ArrayElement",
                            value: { type: "Value", value: 5 },
                          },
                        ],
                        type: "Array",
                      },
                    },
                  ],
                  type: "Array",
                },
              },
            ],
            type: "Array",
          },
          index: 0,
          type: "AccessElement",
        },
        index: 0,
        type: "AccessElement",
      },
      index: 0,
      type: "AccessElement",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = 5;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen infers 5 | null
      TypegenQueryResult<typeof query>
    >();
  });

  it("[true,false][0..1]", async () => {
    const query = "[true,false][0..1]";

    const tree = parse(query);

    const expectedTree = {
      base: {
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
      },
      isInclusive: true,
      left: 0,
      right: 1,
      type: "Slice",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [true, false] as boolean[];

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("[true,false][0...2]", async () => {
    const query = "[true,false][0...2]";

    const tree = parse(query);

    const expectedTree = {
      base: {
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
      },
      isInclusive: false,
      left: 0,
      right: 2,
      type: "Slice",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [true, false] as boolean[];

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("*[0..10][1...9][3..4]", async () => {
    const query = "*[0..10][1...9][3..4]";

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: {
          base: { type: "Everything" },
          isInclusive: true,
          left: 0,
          right: 10,
          type: "Slice",
        },
        isInclusive: false,
        left: 1,
        right: 9,
        type: "Slice",
      },
      isInclusive: true,
      left: 3,
      right: 4,
      type: "Slice",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [4, 5] as (typeof dataset)[number][];

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it.failing("false[true]", async () => {
    const query = "false[true]";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Value", value: false },
      expr: { type: "Value", value: true },
      type: "Filter",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = false;

    // TODO https://github.com/sanity-io/groq-js/issues/146
    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen infers false[], but it's actually false
      TypegenQueryResult<typeof query>
    >();
  });

  it("[true,false][true]", async () => {
    const query = "[true,false][true]";

    const tree = parse(query);

    const expectedTree = {
      base: {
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
      },
      expr: { type: "Value", value: true },
      type: "Filter",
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

  it("[true,false][false]", async () => {
    const query = "[true,false][false]";

    const tree = parse(query);

    const expectedTree = {
      base: {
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
      },
      expr: { type: "Value", value: false },
      type: "Filter",
    } as const;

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

  it("[true,false][true][true][true]", async () => {
    const query = "[true,false][true][true][true]";

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: {
          base: {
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
          },
          expr: { type: "Value", value: true },
          type: "Filter",
        },
        expr: { type: "Value", value: true },
        type: "Filter",
      },
      expr: { type: "Value", value: true },
      type: "Filter",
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

  it("*[true]", async () => {
    const query = "*[true]";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      expr: { type: "Value", value: true },
      type: "Filter",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "foo" }, { _type: "bar" }] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [{ _type: "foo" }, { _type: "bar" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it('*[_type=="foo"]', async () => {
    const query = '*[_type=="foo"]';

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      expr: {
        left: { name: "_type", type: "AccessAttribute" },
        op: "==",
        right: { type: "Value", value: "foo" },
        type: "OpCall",
      },
      type: "Filter",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "foo" }, { _type: "bar" }] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [{ _type: "foo" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it('*[_type!="bar"][_type!="baz"][_type=="foo"]', async () => {
    const query = '*[_type!="bar"][_type!="baz"][_type=="foo"]';

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: {
          base: { type: "Everything" },
          expr: {
            left: { name: "_type", type: "AccessAttribute" },
            op: "!=",
            right: { type: "Value", value: "bar" },
            type: "OpCall",
          },
          type: "Filter",
        },
        expr: {
          left: { name: "_type", type: "AccessAttribute" },
          op: "!=",
          right: { type: "Value", value: "baz" },
          type: "OpCall",
        },
        type: "Filter",
      },
      expr: {
        left: { name: "_type", type: "AccessAttribute" },
        op: "==",
        right: { type: "Value", value: "foo" },
        type: "OpCall",
      },
      type: "Filter",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [
      { _type: "foo" },
      { _type: "bar" },
      { _type: "baz" },
    ] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [{ _type: "foo" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("[true,false][]", async () => {
    const query = "[true,false][]";

    const tree = parse(query);

    const expectedTree = {
      base: {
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
      },
      type: "ArrayCoerce",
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

  it("*[]", async () => {
    const query = "*[]";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Everything" },
      type: "ArrayCoerce",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "foo" }, { _type: "bar" }] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [{ _type: "foo" }, { _type: "bar" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("false[]", async () => {
    const query = "false[]";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Value", value: false },
      type: "ArrayCoerce",
    } as const;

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

  it('{"key":"value"}{key}', async () => {
    const query = '{"key":"value"}{key}';

    const tree = parse(query);

    const expectedTree = {
      base: {
        attributes: [
          {
            name: "key",
            type: "ObjectAttributeValue",
            value: { type: "Value", value: "value" },
          },
        ],
        type: "Object",
      },
      expr: {
        attributes: [
          {
            name: "key",
            type: "ObjectAttributeValue",
            value: { name: "key", type: "AccessAttribute" },
          },
        ],
        type: "Object",
      },
      type: "Projection",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { key: "value" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it('{"key":"value"}|{key}', async () => {
    const query = '{"key":"value"}|{key}';

    const tree = parse(query);

    const expectedTree = {
      base: {
        attributes: [
          {
            name: "key",
            type: "ObjectAttributeValue",
            value: { type: "Value", value: "value" },
          },
        ],
        type: "Object",
      },
      expr: {
        attributes: [
          {
            name: "key",
            type: "ObjectAttributeValue",
            value: { name: "key", type: "AccessAttribute" },
          },
        ],
        type: "Object",
      },
      type: "Projection",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = { key: "value" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      TypegenQueryResult<typeof query>
    >();
  });

  it("null{key}", async () => {
    const query = "null{key}";

    const tree = parse(query);

    const expectedTree = {
      base: { type: "Value", value: null },
      expr: {
        attributes: [
          {
            name: "key",
            type: "ObjectAttributeValue",
            value: { name: "key", type: "AccessAttribute" },
          },
        ],
        type: "Object",
      },
      type: "Projection",
    } as const;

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

  it('[{"key":"value"}]{key}', async () => {
    const query = '[{"key":"value"}]{key}';

    const tree = parse(query);

    const expectedTree = {
      base: {
        elements: [
          {
            isSplat: false,
            type: "ArrayElement",
            value: {
              attributes: [
                {
                  name: "key",
                  type: "ObjectAttributeValue",
                  value: { type: "Value", value: "value" },
                },
              ],
              type: "Object",
            },
          },
        ],
        type: "Array",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "key",
              type: "ObjectAttributeValue",
              value: { name: "key", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [{ key: "value" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it('[{"key":"value"}]|{key}', async () => {
    const query = '[{"key":"value"}]|{key}';

    const tree = parse(query);

    const expectedTree = {
      base: {
        elements: [
          {
            isSplat: false,
            type: "ArrayElement",
            value: {
              attributes: [
                {
                  name: "key",
                  type: "ObjectAttributeValue",
                  value: { type: "Value", value: "value" },
                },
              ],
              type: "Object",
            },
          },
        ],
        type: "Array",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "key",
              type: "ObjectAttributeValue",
              value: { name: "key", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const result = await (await evaluate(tree)).get();

    const expectedResult = [{ key: "value" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedResult>
    >();
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<typeof query>
    >();
  });

  it('*[_type == "foo"]{name}', async () => {
    const query = '*[_type == "foo"]{name}';

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { type: "Everything" },
        expr: {
          left: { name: "_type", type: "AccessAttribute" },
          op: "==",
          right: { type: "Value", value: "foo" },
          type: "OpCall",
        },
        type: "Filter",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "name",
              type: "ObjectAttributeValue",
              value: { name: "name", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [
      { _type: "foo", name: "foo" },
      { _type: "bar", name: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [{ name: "foo" }] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("@[]{name} (with optional name)", async () => {
    const query = "@[]{name}";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { type: "This" }, type: "ArrayCoerce" },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "name",
              type: "ObjectAttributeValue",
              value: { name: "name", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = [
      { _type: "foo", name: "foo" },
      { _type: "foo" },
      { _type: "foo" } as { _type: "foo"; name?: string },
    ] as const;

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = [
      { name: "foo" },
      { name: null },
      { name: null as string | null },
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: WritableDeep<typeof root> }>
      >
    >();
  });

  it("foo[] (with optional array)", async () => {
    const query = "foo[]";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      type: "ArrayCoerce",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = {} as { foo?: string[] };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = null as string[] | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("foo[]{name} (with optional array)", async () => {
    const query = "foo[]{name}";

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { name: "foo", type: "AccessAttribute" },
        type: "ArrayCoerce",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "name",
              type: "ObjectAttributeValue",
              value: { name: "name", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = {} as { foo?: { name: string }[] };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = null as { name: string }[] | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("foo{name} (with optional object)", async () => {
    const query = "foo{name}";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      expr: {
        attributes: [
          {
            name: "name",
            type: "ObjectAttributeValue",
            value: { name: "name", type: "AccessAttribute" },
          },
        ],
        type: "Object",
      },
      type: "Projection",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = {} as { foo?: { name: string } };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = null as { name: string } | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("foo{name} (with nullable object)", async () => {
    const query = "foo{name}";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      expr: {
        attributes: [
          {
            name: "name",
            type: "ObjectAttributeValue",
            value: { name: "name", type: "AccessAttribute" },
          },
        ],
        type: "Object",
      },
      type: "Projection",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const root = { foo: null } as { foo: { name: string } | null };

    const result = await (await evaluate(tree, { root })).get();

    const expectedResult = null as { name: string } | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<typeof query, ScopeFromPartialScope<{ this: typeof root }>>
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{ this: typeof root }>
      >
    >();
  });

  it("$param->", async () => {
    const query = "$param->";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "param", type: "Parameter" },
      type: "Deref",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = { param: { _type: "reference", _ref: "foo" } } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = { _id: "foo", _type: "foo", value: "foo" } as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("foo-> (with optional reference)", async () => {
    const query = "foo->";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      type: "Deref",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "bar", _id: "id", value: "foo" }] as const;

    const root = {} as { foo?: ReferenceValue<"bar"> };

    const result = await (await evaluate(tree, { dataset, root })).get();

    const expectedResult = null as {
      _id: "id";
      _type: "bar";
      value: "foo";
    } | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{
          context: ScopeFromPartialContext<{
            dataset: WritableDeep<typeof dataset>;
          }>["context"];
          this: typeof root;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{
          context: ScopeFromPartialContext<{
            dataset: WritableDeep<typeof dataset>;
          }>["context"];
          this: typeof root;
        }>
      >
    >();
  });

  it("foo-> (with nullable reference)", async () => {
    const query = "foo->";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "foo", type: "AccessAttribute" },
      type: "Deref",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "bar", _id: "id", value: "foo" }] as const;

    const root = { foo: null } as { foo: ReferenceValue<"bar"> | null };

    const result = await (await evaluate(tree, { dataset, root })).get();

    const expectedResult = null as {
      _id: "id";
      _type: "bar";
      value: "foo";
    } | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{
          context: ScopeFromPartialContext<{
            dataset: WritableDeep<typeof dataset>;
          }>["context"];
          this: typeof root;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{
          context: ScopeFromPartialContext<{
            dataset: WritableDeep<typeof dataset>;
          }>["context"];
          this: typeof root;
        }>
      >
    >();
  });

  it("foo->value (with optional reference)", async () => {
    const query = "foo->value";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "foo", type: "AccessAttribute" }, type: "Deref" },
      name: "value",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [{ _type: "bar", _id: "id", value: "foo" }] as const;

    const root = {} as { foo?: ReferenceValue<"bar"> };

    const result = await (await evaluate(tree, { dataset, root })).get();

    const expectedResult = null as "foo" | null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialScope<{
          context: ScopeFromPartialContext<{
            dataset: WritableDeep<typeof dataset>;
          }>["context"];
          this: typeof root;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialScope<{
          context: ScopeFromPartialContext<{
            dataset: WritableDeep<typeof dataset>;
          }>["context"];
          this: typeof root;
        }>
      >
    >();
  });

  it("$param->value", async () => {
    const query = "$param->value";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "Deref" },
      name: "value",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = { param: { _type: "reference", _ref: "foo" } } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = "foo";

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param[]->", async () => {
    const query = "$param[]->";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "ArrayCoerce" },
      expr: { base: { type: "This" }, type: "Deref" },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: [
        { _type: "reference", _ref: "foo" },
        { _type: "reference", _ref: "bar" },
        { _type: "reference", _ref: "bar2" },
      ],
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
      null,
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param[]->value", async () => {
    const query = "$param[]->value";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "ArrayCoerce" },
      expr: {
        base: { base: { type: "This" }, type: "Deref" },
        name: "value",
        type: "AccessAttribute",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: [
        { _type: "reference", _ref: "foo" },
        { _type: "reference", _ref: "bar" },
        { _type: "reference", _ref: "bar2" },
      ],
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = ["foo", "bar", null] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param[]->{value}", async () => {
    const query = "$param[]->{value}";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "ArrayCoerce" },
      expr: {
        base: { base: { type: "This" }, type: "Deref" },
        expr: {
          attributes: [
            {
              name: "value",
              type: "ObjectAttributeValue",
              value: { name: "value", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    // TODO The evaluations are equivalent, but the parse tree is not.
    expectType<Parse<typeof query>>().not.toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: [
        { _type: "reference", _ref: "foo" },
        { _type: "reference", _ref: "bar" },
        { _type: "reference", _ref: "bar2" },
      ],
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = [{ value: "foo" }, { value: "bar" }, null] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param-> (weak)", async () => {
    const query = "$param->";

    const tree = parse(query);

    const expectedTree = {
      base: { name: "param", type: "Parameter" },
      type: "Deref",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: { _type: "reference", _ref: "foo2", weak: true },
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param->value (weak)", async () => {
    const query = "$param->value";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "Deref" },
      name: "value",
      type: "AccessAttribute",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: { _type: "reference", _ref: "foo2", weak: true },
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = null;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param[]-> (weak)", async () => {
    const query = "$param[]->";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "ArrayCoerce" },
      expr: { base: { type: "This" }, type: "Deref" },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: [
        { _type: "reference", _ref: "foo", weak: true },
        { _type: "reference", _ref: "bar", weak: true },
        { _type: "reference", _ref: "foo2", weak: true },
      ],
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
      null,
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param[]->value (weak)", async () => {
    const query = "$param[]->value";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "ArrayCoerce" },
      expr: {
        base: { base: { type: "This" }, type: "Deref" },
        name: "value",
        type: "AccessAttribute",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: [
        { _type: "reference", _ref: "foo", weak: true },
        { _type: "reference", _ref: "bar", weak: true },
        { _type: "reference", _ref: "foo2", weak: true },
      ],
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = ["foo", "bar", null] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("$param[]->{value} (weak)", async () => {
    const query = "$param[]->{value}";

    const tree = parse(query);

    const expectedTree = {
      base: { base: { name: "param", type: "Parameter" }, type: "ArrayCoerce" },
      expr: {
        base: { base: { type: "This" }, type: "Deref" },
        expr: {
          attributes: [
            {
              name: "value",
              type: "ObjectAttributeValue",
              value: { name: "value", type: "AccessAttribute" },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    // TODO The evaluations are equivalent, but the parse tree is not.
    expectType<Parse<typeof query>>().not.toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const params = {
      param: [
        { _type: "reference", _ref: "foo", weak: true },
        { _type: "reference", _ref: "bar", weak: true },
        { _type: "reference", _ref: "foo2", weak: true },
      ],
    } as const;

    const dataset = [
      { _id: "foo", _type: "foo", value: "foo" },
      { _id: "bar", _type: "bar", value: "bar" },
    ] as const;

    const result = await (await evaluate(tree, { dataset, params })).get();

    const expectedResult = [{ value: "foo" }, { value: "bar" }, null] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen doesn't infer tuples
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{
          dataset: WritableDeep<typeof dataset>;
          parameters: WritableDeep<typeof params>;
        }>
      >
    >();
  });

  it("#638 seven projections", async () => {
    // https://github.com/saiichihashimoto/sanity-typed/issues/638
    const query = `*[_id=="id"]{
      "1": obj7.a,
      "2": obj7.b,
      "3": obj7.c,
      "4": obj7.d,
      "5": obj7.e,
      "6": obj7.f,
      "7": obj7.g,
    }`;

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { type: "Everything" },
        expr: {
          left: { name: "_id", type: "AccessAttribute" },
          op: "==",
          right: { type: "Value", value: "id" },
          type: "OpCall",
        },
        type: "Filter",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "1",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "a",
                type: "AccessAttribute",
              },
            },
            {
              name: "2",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "b",
                type: "AccessAttribute",
              },
            },
            {
              name: "3",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "c",
                type: "AccessAttribute",
              },
            },
            {
              name: "4",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "d",
                type: "AccessAttribute",
              },
            },
            {
              name: "5",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "e",
                type: "AccessAttribute",
              },
            },
            {
              name: "6",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "f",
                type: "AccessAttribute",
              },
            },
            {
              name: "7",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj7", type: "AccessAttribute" },
                name: "g",
                type: "AccessAttribute",
              },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [
      {
        _id: "id",
        obj7: { a: "a", b: "b", c: "c", d: "d", e: "e", f: "f", g: "g" },
      },
    ] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [
      { 1: "a", 2: "b", 3: "c", 4: "d", 5: "e", 6: "f", 7: "g" },
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen generates the same key for every numeric key
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("#638 eight projections", async () => {
    // https://github.com/saiichihashimoto/sanity-typed/issues/638
    const query = `*[_id=="id"]{
      "1": obj8.a,
      "2": obj8.b,
      "3": obj8.c,
      "4": obj8.d,
      "5": obj8.e,
      "6": obj8.f,
      "7": obj8.g,
      "8": obj8.h,
    }`;

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { type: "Everything" },
        expr: {
          left: { name: "_id", type: "AccessAttribute" },
          op: "==",
          right: { type: "Value", value: "id" },
          type: "OpCall",
        },
        type: "Filter",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "1",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "a",
                type: "AccessAttribute",
              },
            },
            {
              name: "2",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "b",
                type: "AccessAttribute",
              },
            },
            {
              name: "3",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "c",
                type: "AccessAttribute",
              },
            },
            {
              name: "4",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "d",
                type: "AccessAttribute",
              },
            },
            {
              name: "5",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "e",
                type: "AccessAttribute",
              },
            },
            {
              name: "6",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "f",
                type: "AccessAttribute",
              },
            },
            {
              name: "7",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "g",
                type: "AccessAttribute",
              },
            },
            {
              name: "8",
              type: "ObjectAttributeValue",
              value: {
                base: { name: "obj8", type: "AccessAttribute" },
                name: "h",
                type: "AccessAttribute",
              },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [
      {
        _id: "id",
        obj8: {
          a: "a",
          b: "b",
          c: "c",
          d: "d",
          e: "e",
          f: "f",
          g: "g",
          h: "h",
        },
      },
    ] as const;

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [
      { 1: "a", 2: "b", 3: "c", 4: "d", 5: "e", 6: "f", 7: "g", 8: "h" },
    ] as const;

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<WritableDeep<typeof expectedResult>>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen generates the same key for every numeric key
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("#641 projecting an optional array field", async () => {
    // https://github.com/saiichihashimoto/sanity-typed/issues/641
    const query = `
    *[_type == "foo" && type == "links"]{
        _id,
        title,
        links[]{
            _key,
            title,
            url,
            target
        }
    }
`;

    const tree = parse(query);

    const expectedTree = {
      base: {
        base: { type: "Everything" },
        expr: {
          left: {
            left: { name: "_type", type: "AccessAttribute" },
            op: "==",
            right: { type: "Value", value: "foo" },
            type: "OpCall",
          },
          right: {
            left: { name: "type", type: "AccessAttribute" },
            op: "==",
            right: { type: "Value", value: "links" },
            type: "OpCall",
          },
          type: "And",
        },
        type: "Filter",
      },
      expr: {
        base: { type: "This" },
        expr: {
          attributes: [
            {
              name: "_id",
              type: "ObjectAttributeValue",
              value: { name: "_id", type: "AccessAttribute" },
            },
            {
              name: "title",
              type: "ObjectAttributeValue",
              value: { name: "title", type: "AccessAttribute" },
            },
            {
              name: "links",
              type: "ObjectAttributeValue",
              value: {
                base: {
                  base: { name: "links", type: "AccessAttribute" },
                  type: "ArrayCoerce",
                },
                expr: {
                  base: { type: "This" },
                  expr: {
                    attributes: [
                      {
                        name: "_key",
                        type: "ObjectAttributeValue",
                        value: { name: "_key", type: "AccessAttribute" },
                      },
                      {
                        name: "title",
                        type: "ObjectAttributeValue",
                        value: { name: "title", type: "AccessAttribute" },
                      },
                      {
                        name: "url",
                        type: "ObjectAttributeValue",
                        value: { name: "url", type: "AccessAttribute" },
                      },
                      {
                        name: "target",
                        type: "ObjectAttributeValue",
                        value: { name: "target", type: "AccessAttribute" },
                      },
                    ],
                    type: "Object",
                  },
                  type: "Projection",
                },
                type: "Map",
              },
            },
          ],
          type: "Object",
        },
        type: "Projection",
      },
      type: "Map",
    } as const;

    expect(tree).toStrictEqual(expectedTree);
    expectType<Parse<typeof query>>().toStrictEqual<
      WritableDeep<typeof expectedTree>
    >();

    const dataset = [
      { _id: "without-links", _type: "foo", title: "title", type: "links" },
      {
        _id: "with-links",
        _type: "foo",
        links: [{ _key: "key", target: "_blank", title: "link" }],
        title: "title",
        type: "links",
      },
    ] as {
      _id: string;
      _type: "foo";
      links?: {
        _key: string;
        target?: "_blank" | "_self";
        title?: string;
        url?: string;
      }[];
      title: string;
      type: "about" | "links" | "social";
    }[];

    const result = await (await evaluate(tree, { dataset })).get();

    const expectedResult = [
      { _id: "without-links", links: null, title: "title" },
      {
        _id: "with-links",
        links: [{ _key: "key", target: "_blank", title: "link", url: null }],
        title: "title",
      },
    ] as {
      _id: string;
      links:
        | {
            _key: string;
            target: "_blank" | "_self" | null;
            title: string | null;
            url: string | null;
          }[]
        | null;
      title: string;
    }[];

    expect(result).toStrictEqual(expectedResult);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >().toStrictEqual<
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: WritableDeep<typeof dataset> }>
      >
    >();
  });

  it("many attribute accesses", () => {
    const query = repeat("a#", ".", 25);

    expect(parse(query)).toHaveProperty("name", "a24");
    expectType<Parse<typeof query>["name"]>().toStrictEqual<"a24">();
  });

  it("many dereferences", () => {
    const query = `a${repeat("->", "", 20)}` as const;

    expect(parse(query)).toHaveProperty("type", "Deref");
    expectType<Parse<typeof query>["type"]>().toStrictEqual<"Deref">();
  });

  it("many filters", () => {
    const query = `*${repeat("[a==#]", "", 12)}` as const;

    expect(parse(query)).toHaveProperty("expr.right.value", 11);
    expectType<
      Parse<typeof query>["expr"]["right"]["value"]
    >().toStrictEqual<11>();
  });

  it("many projections", () => {
    const query = `*${repeat("{a#}", "", 50)}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 1);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<1>();
  });

  it("filter over many documents", async () => {
    const query = "count(*[a==1])";
    const dataset = Array.from({ length: 60 }, () => ({ a: 1 as const }));

    type Documents<TDocuments extends { a: 1 }[] = []> =
      TDocuments["length"] extends 60
        ? TDocuments
        : Documents<[...TDocuments, { a: 1 }]>;

    const result = await (await evaluate(parse(query), { dataset })).get();

    expect(result).toBe(60);
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: Documents }>
      >
    >().toStrictEqual<60>();
    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{ dataset: Documents }>
      >
    >().toStrictEqual<
      // @ts-expect-error -- TODO typegen infers number
      TypegenQueryResult<
        typeof query,
        ScopeFromPartialContext<{ dataset: Documents }>
      >
    >();
  });
});
