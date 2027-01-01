import { describe, expect, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";
import { DateTime, evaluate, parse } from "groq-js";
import type { GroqFunction } from "groq-js";
import type { WritableDeep } from "type-fest";

import type { TypegenQueryResult } from "@sanity-typed/typegen-jest";

import type { ExecuteQuery, Parse } from ".";
import type { ScopeFromPartialContext } from "./internal";
import { repeat } from "./test-utils";

describe("operators", () => {
  describe("&&", () => {
    it("true&&true", async () => {
      const query = "true&&true";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { type: "Value", value: true },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("false&&true", async () => {
      const query = "false&&true";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { type: "Value", value: true },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("true&&false", async () => {
      const query = "true&&false";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { type: "Value", value: false },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("false&&false", async () => {
      const query = "false&&false";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { type: "Value", value: false },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("$param&&true (boolean)", async () => {
      const query = "$param&&true";

      const tree = parse(query);

      const expectedTree = {
        left: { name: "param", type: "Parameter" },
        right: { type: "Value", value: true },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("$param&&false (boolean)", async () => {
      const query = "$param&&false";

      const tree = parse(query);

      const expectedTree = {
        left: { name: "param", type: "Parameter" },
        right: { type: "Value", value: false },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("true&&$param (boolean)", async () => {
      const query = "true&&$param";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { name: "param", type: "Parameter" },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("false&&$param (boolean)", async () => {
      const query = "false&&$param";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { name: "param", type: "Parameter" },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it('""&&false', async () => {
      const query = '""&&false';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "" },
        right: { type: "Value", value: false },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('false&&""', async () => {
      const query = 'false&&""';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { type: "Value", value: "" },
        type: "And",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('""&&true', async () => {
      const query = '""&&true';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "" },
        right: { type: "Value", value: true },
        type: "And",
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

    it('true&&""', async () => {
      const query = 'true&&""';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { type: "Value", value: "" },
        type: "And",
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

    it('""&&""', async () => {
      const query = '""&&""';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "" },
        right: { type: "Value", value: "" },
        type: "And",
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

    it("many &&", () => {
      const query = repeat("a#", "&&", 50);

      expect(parse(query)).toHaveProperty("right.name", "a49");
      expectType<Parse<typeof query>["right"]["name"]>().toStrictEqual<"a49">();
    });

    it("many && with comparisons", () => {
      const query = `*[${repeat('a#=="x"', "&&", 25)}]` as const;

      expect(parse(query)).toHaveProperty("expr.right.left.name", "a24");
      expectType<
        Parse<typeof query>["expr"]["right"]["left"]["name"]
      >().toStrictEqual<"a24">();
    });
  });

  describe("||", () => {
    it("false||false", async () => {
      const query = "false||false";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { type: "Value", value: false },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("false||true", async () => {
      const query = "false||true";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { type: "Value", value: true },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("true||false", async () => {
      const query = "true||false";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { type: "Value", value: false },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("true||true", async () => {
      const query = "true||true";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { type: "Value", value: true },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("$param||true (boolean)", async () => {
      const query = "$param||true";

      const tree = parse(query);

      const expectedTree = {
        left: { name: "param", type: "Parameter" },
        right: { type: "Value", value: true },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("$param||false (boolean)", async () => {
      const query = "$param||false";

      const tree = parse(query);

      const expectedTree = {
        left: { name: "param", type: "Parameter" },
        right: { type: "Value", value: false },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("true||$param (boolean)", async () => {
      const query = "true||$param";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { name: "param", type: "Parameter" },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("false||$param (boolean)", async () => {
      const query = "false||$param";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { name: "param", type: "Parameter" },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: true as boolean } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it('""||true', async () => {
      const query = '""||true';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "" },
        right: { type: "Value", value: true },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('true||""', async () => {
      const query = 'true||""';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: true },
        right: { type: "Value", value: "" },
        type: "Or",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('""||false', async () => {
      const query = '""||false';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "" },
        right: { type: "Value", value: false },
        type: "Or",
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

    it('false||""', async () => {
      const query = 'false||""';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: false },
        right: { type: "Value", value: "" },
        type: "Or",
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

    it('""||""', async () => {
      const query = '""||""';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "" },
        right: { type: "Value", value: "" },
        type: "Or",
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

    it("many ||", () => {
      const query = repeat("a#", "||", 50);

      expect(parse(query)).toHaveProperty("right.name", "a49");
      expectType<Parse<typeof query>["right"]["name"]>().toStrictEqual<"a49">();
    });
  });

  describe("!", () => {
    it("!true", async () => {
      const query = "!true";

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: true },
        type: "Not",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("!false", async () => {
      const query = "!false";

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: false },
        type: "Not",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('!"string"', async () => {
      const query = '!"string"';

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: "string" },
        type: "Not",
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
  });

  describe("==", () => {
    it("4==5", async () => {
      const query = "4==5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "==",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("5==5", async () => {
      const query = "5==5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 5 },
        op: "==",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("!=", () => {
    it("4!=5", async () => {
      const query = "4!=5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "!=",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("5!=5", async () => {
      const query = "5!=5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 5 },
        op: "!=",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("in with non-literals", () => {
    const params = {
      array: [1] as number[],
      boolean: true as boolean,
      empty: [] as number[],
      five: 5,
      nullable: null as number | null,
      nullableArray: null as number[] | null,
      number: 5 as number,
      numberOrString: 5 as number | string,
      oneOrThree: 3 as 1 | 3,
      oneOrTwo: 2 as 1 | 2,
      string: "a.b" as string,
      threeOrFour: 3 as 3 | 4,
    } as const;

    type TestScope = ScopeFromPartialContext<{ parameters: typeof params }>;

    it("1 in [1,2]", async () => {
      const query = "1 in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("3 in [1,2]", async () => {
      const query = "3 in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("null in [1,null]", async () => {
      const query = "null in [1,null]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$five in [1,5]", async () => {
      const query = "$five in [1,5]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$number in [1,2]", async () => {
      const query = "$number in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$number in [5]", async () => {
      const query = "$number in [5]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$oneOrThree in [1,2]", async () => {
      const query = "$oneOrThree in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$oneOrTwo in [1,2]", async () => {
      const query = "$oneOrTwo in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$threeOrFour in [1,2]", async () => {
      const query = "$threeOrFour in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$nullable in [1,2]", async () => {
      const query = "$nullable in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$boolean in [true]", async () => {
      const query = "$boolean in [true]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$boolean in [true,false]", async () => {
      const query = "$boolean in [true,false]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$string in [1,2]", async () => {
      const query = "$string in [1,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<
        ExecuteQuery<typeof query, TestScope>
      >().toStrictEqual<false>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in [$number,2]", async () => {
      const query = "1 in [$number,2]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in [$number,1]", async () => {
      const query = "1 in [$number,1]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$oneOrTwo in [1,$number]", async () => {
      const query = "$oneOrTwo in [1,$number]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in $array", async () => {
      const query = "1 in $array";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in $empty", async () => {
      const query = "1 in $empty";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$number in $array", async () => {
      const query = "$number in $array";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("$string in $array", async () => {
      const query = "$string in $array";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<
        ExecuteQuery<typeof query, TestScope>
      >().toStrictEqual<false>();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in []", async () => {
      const query = "1 in []";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<
        ExecuteQuery<typeof query, TestScope>
      >().toStrictEqual<false>();
      // @ts-expect-error -- TODO typegen infers never, but it's actually false
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("[1] in [[1]]", async () => {
      const query = "[1] in [[1]]";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(false);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in 5", async () => {
      const query = "1 in 5";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBeNull();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it("1 in $nullableArray", async () => {
      const query = "1 in $nullableArray";

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBeNull();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it('$string in path("a.*")', async () => {
      const query = '$string in path("a.*")';

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBe(true);
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof query, TestScope>
      >();
    });

    it('$numberOrString in path("a.*")', async () => {
      const query = '$numberOrString in path("a.*")';

      const result = await (
        await evaluate(parse(query, { params }), { params })
      ).get();

      expect(result).toBeNull();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        boolean | null
      >();
      expectType<ExecuteQuery<typeof query, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean, but it's null when it isn't a string
        TypegenQueryResult<typeof query, TestScope>
      >();
    });
  });

  describe("equality of non-literals", () => {
    // https://github.com/saiichihashimoto/sanity-typed/issues/333
    const params = {
      array: [1] as number[],
      boolean: true as boolean,
      five: 5,
      nullable: null as number | null,
      number: 5 as number,
      object: { foo: "foo" },
      oneOrTwo: 2 as 1 | 2,
      prefixed: "foo-bar" as `foo-${string}`,
      string: "foo" as string,
      threeOrFour: 3 as 3 | 4,
      twoOrThree: 2 as 2 | 3,
    } as const;

    type TestScope = ScopeFromPartialContext<{ parameters: typeof params }>;

    const evaluateBoth = async (equal: string, notEqual: string) => [
      await (await evaluate(parse(equal, { params }), { params })).get(),
      await (await evaluate(parse(notEqual, { params }), { params })).get(),
    ];

    it("1+2==3", async () => {
      const equal = "1+2==3";
      const notEqual = "1+2!=3";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<
        ExecuteQuery<typeof equal, TestScope>
      >().toStrictEqual<boolean>();
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<
        ExecuteQuery<typeof notEqual, TestScope>
      >().toStrictEqual<boolean>();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$number==$number", async () => {
      const equal = "$number==$number";
      const notEqual = "$number!=$number";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$number==5", async () => {
      const equal = "$number==5";
      const notEqual = "$number!=5";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("5==$number", async () => {
      const equal = "5==$number";
      const notEqual = "5!=$number";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it('$string=="foo"', async () => {
      const equal = '$string=="foo"';
      const notEqual = '$string!="foo"';

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$boolean==true", async () => {
      const equal = "$boolean==true";
      const notEqual = "$boolean!=true";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$nullable==null", async () => {
      const equal = "$nullable==null";
      const notEqual = "$nullable!=null";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$nullable==5", async () => {
      const equal = "$nullable==5";
      const notEqual = "$nullable!=5";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$oneOrTwo==$twoOrThree", async () => {
      const equal = "$oneOrTwo==$twoOrThree";
      const notEqual = "$oneOrTwo!=$twoOrThree";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$oneOrTwo==2", async () => {
      const equal = "$oneOrTwo==2";
      const notEqual = "$oneOrTwo!=2";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$oneOrTwo==$oneOrTwo", async () => {
      const equal = "$oneOrTwo==$oneOrTwo";
      const notEqual = "$oneOrTwo!=$oneOrTwo";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it('$prefixed=="foo-bar"', async () => {
      const equal = '$prefixed=="foo-bar"';
      const notEqual = '$prefixed!="foo-bar"';

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$prefixed==$prefixed", async () => {
      const equal = "$prefixed==$prefixed";
      const notEqual = "$prefixed!=$prefixed";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it('$prefixed=="bar"', async () => {
      const equal = '$prefixed=="bar"';
      const notEqual = '$prefixed!="bar"';

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<
        ExecuteQuery<typeof equal, TestScope>
      >().toStrictEqual<false>();
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<
        ExecuteQuery<typeof notEqual, TestScope>
      >().toStrictEqual<true>();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it('dateTime("2020-01-01T00:00:00Z")==dateTime("2020-01-01T00:00:00Z")', async () => {
      const equal =
        'dateTime("2020-01-01T00:00:00Z")==dateTime("2020-01-01T00:00:00Z")';
      const notEqual =
        'dateTime("2020-01-01T00:00:00Z")!=dateTime("2020-01-01T00:00:00Z")';

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$five==5", async () => {
      const equal = "$five==5";
      const notEqual = "$five!=5";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("null==null", async () => {
      const equal = "null==null";
      const notEqual = "null!=null";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("true==true", async () => {
      const equal = "true==true";
      const notEqual = "true!=true";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("true==false", async () => {
      const equal = "true==false";
      const notEqual = "true!=false";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it('"foo"=="foo"', async () => {
      const equal = '"foo"=="foo"';
      const notEqual = '"foo"!="foo"';

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        true,
        false,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$oneOrTwo==$threeOrFour", async () => {
      const equal = "$oneOrTwo==$threeOrFour";
      const notEqual = "$oneOrTwo!=$threeOrFour";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$number==$string", async () => {
      const equal = "$number==$string";
      const notEqual = "$number!=$string";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it('5=="5"', async () => {
      const equal = '5=="5"';
      const notEqual = '5!="5"';

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$number==null", async () => {
      const equal = "$number==null";
      const notEqual = "$number!=null";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$array==$array", async () => {
      const equal = "$array==$array";
      const notEqual = "$array!=$array";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$object==$object", async () => {
      const equal = "$object==$object";
      const notEqual = "$object!=$object";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });

    it("$array==$number", async () => {
      const equal = "$array==$number";
      const notEqual = "$array!=$number";

      await expect(evaluateBoth(equal, notEqual)).resolves.toStrictEqual([
        false,
        true,
      ]);
      expectType<ExecuteQuery<typeof equal, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof equal, TestScope>
      >();
      expectType<ExecuteQuery<typeof notEqual, TestScope>>().toStrictEqual<
        TypegenQueryResult<typeof notEqual, TestScope>
      >();
    });
  });

  describe("<", () => {
    it("4<5", async () => {
      const query = "4<5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "<",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("<=", () => {
    it("4<=5", async () => {
      const query = "4<=5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "<=",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe(">", () => {
    it("4>5", async () => {
      const query = "4>5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: ">",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe(">=", () => {
    it("4>=5", async () => {
      const query = "4>=5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: ">=",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("in", () => {
    it('"string" in ["string","another string"]', async () => {
      const query = '"string" in ["string","another string"]';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "string" },
        op: "in",
        right: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "string" },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "another string" },
            },
          ],
          type: "Array",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean
        TypegenQueryResult<typeof query>
      >();
    });

    it('"not string" in ["string","another string"]', async () => {
      const query = '"not string" in ["string","another string"]';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "not string" },
        op: "in",
        right: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "string" },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "another string" },
            },
          ],
          type: "Array",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("0 in 0...1", async () => {
      const query = "0 in 0...1";

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: 0 },
        isInclusive: false,
        left: { type: "Value", value: 0 },
        right: { type: "Value", value: 1 },
        type: "InRange",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers unknown
        TypegenQueryResult<typeof query>
      >();
    });

    it("5 in 0...1", async () => {
      const query = "5 in 0...1";

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: 5 },
        isInclusive: false,
        left: { type: "Value", value: 0 },
        right: { type: "Value", value: 1 },
        type: "InRange",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers unknown
        TypegenQueryResult<typeof query>
      >();
    });

    it('"string" in 0...1', async () => {
      const query = '"string" in 0...1';

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: "string" },
        isInclusive: false,
        left: { type: "Value", value: 0 },
        right: { type: "Value", value: 1 },
        type: "InRange",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = null;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers unknown
        TypegenQueryResult<typeof query>
      >();
    });

    it('0 in "a"..."b"', async () => {
      const query = '0 in "a"..."b"';

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: 0 },
        isInclusive: false,
        left: { type: "Value", value: "a" },
        right: { type: "Value", value: "b" },
        type: "InRange",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = null;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers unknown
        TypegenQueryResult<typeof query>
      >();
    });

    it('"a.b" in path("a.*")', async () => {
      const query = '"a.b" in path("a.*")';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "a.b" },
        op: "in",
        right: {
          args: [{ type: "Value", value: "a.*" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "path",
          namespace: "global",
          type: "FuncCall",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual({
        ...expectedTree,
        right: { ...expectedTree.right, func: expect.any(Function) },
      });
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('"a.b" in path("b.*")', async () => {
      const query = '"a.b" in path("b.*")';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "a.b" },
        op: "in",
        right: {
          args: [{ type: "Value", value: "b.*" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "path",
          namespace: "global",
          type: "FuncCall",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual({
        ...expectedTree,
        right: { ...expectedTree.right, func: expect.any(Function) },
      });
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = false as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it('5 in path("a.*")', async () => {
      const query = '5 in path("a.*")';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 5 },
        op: "in",
        right: {
          args: [{ type: "Value", value: "a.*" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "path",
          namespace: "global",
          type: "FuncCall",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual({
        ...expectedTree,
        right: { ...expectedTree.right, func: expect.any(Function) },
      });
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = null;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen infers boolean, but it's actually null
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("match", () => {
    it('"foobar" match "foo*"', async () => {
      const query = '"foobar" match "foo*"';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "foobar" },
        op: "match",
        right: { type: "Value", value: "foo*" },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });

    it('"foobar" match ["foo*","*bar"]', async () => {
      const query = '"foobar" match ["foo*","*bar"]';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "foobar" },
        op: "match",
        right: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "foo*" },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "*bar" },
            },
          ],
          type: "Array",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });

    it('["foobar","baz"] match "foo*"', async () => {
      const query = '["foobar","baz"] match "foo*"';

      const tree = parse(query);

      const expectedTree = {
        left: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "foobar" },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "baz" },
            },
          ],
          type: "Array",
        },
        op: "match",
        right: { type: "Value", value: "foo*" },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });

    it('["foobar","baz"] match ["foo*","*bar"]', async () => {
      const query = '["foobar","baz"] match ["foo*","*bar"]';

      const tree = parse(query);

      const expectedTree = {
        left: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "foobar" },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "baz" },
            },
          ],
          type: "Array",
        },
        op: "match",
        right: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "foo*" },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: "*bar" },
            },
          ],
          type: "Array",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = true as boolean;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer boolean
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("+ (prefix)", () => {
    it("+5", async () => {
      const query = "+5";

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: 5 },
        type: "Pos",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 5 as const;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("+$param (5)", async () => {
      const query = "+$param";

      const tree = parse(query);

      const expectedTree = {
        base: { name: "param", type: "Parameter" },
        type: "Pos",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: 5 } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = 5;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("+$param (-5)", async () => {
      const query = "+$param";

      const tree = parse(query);

      const expectedTree = {
        base: { name: "param", type: "Parameter" },
        type: "Pos",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: -5 } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = -5;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("+$param (string)", async () => {
      const query = "+$param";

      const tree = parse(query);

      const expectedTree = {
        base: { name: "param", type: "Parameter" },
        type: "Pos",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: "foo" } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = null;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });
  });

  describe("- (prefix)", () => {
    it("-5", async () => {
      const query = "-5";

      const tree = parse(query);

      const expectedTree = {
        base: { type: "Value", value: 5 },
        type: "Neg",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = -5 as const;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("-$param (5)", async () => {
      const query = "-$param";

      const tree = parse(query);

      const expectedTree = {
        base: { name: "param", type: "Parameter" },
        type: "Neg",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: 5 } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = -5;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("-$param (-5)", async () => {
      const query = "-$param";

      const tree = parse(query);

      const expectedTree = {
        base: { name: "param", type: "Parameter" },
        type: "Neg",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: -5 } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = 5;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });

    it("-$param (string)", async () => {
      const query = "-$param";

      const tree = parse(query);

      const expectedTree = {
        base: { name: "param", type: "Parameter" },
        type: "Neg",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const params = { param: "foo" } as const;

      const result = await (await evaluate(tree, { params })).get();

      const expectedResult = null;

      expect(result).toStrictEqual(expectedResult);
      expectType<
        ExecuteQuery<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >().toStrictEqual<
        TypegenQueryResult<
          typeof query,
          ScopeFromPartialContext<{ parameters: WritableDeep<typeof params> }>
        >
      >();
    });
  });

  describe("+", () => {
    it('"foo"+"bar"', async () => {
      const query = '"foo"+"bar"';

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: "foo" },
        op: "+",
        right: { type: "Value", value: "bar" },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = "foobar";

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        TypegenQueryResult<typeof query>
      >();
    });

    it("4+5", async () => {
      const query = "4+5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "+",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 9 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer number
        TypegenQueryResult<typeof query>
      >();
    });

    it("[1,2]+[3,4]", async () => {
      const query = "[1,2]+[3,4]";

      const tree = parse(query);

      const expectedTree = {
        left: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: 1 },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: 2 },
            },
          ],
          type: "Array",
        },
        op: "+",
        right: {
          elements: [
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: 3 },
            },
            {
              isSplat: false,
              type: "ArrayElement",
              value: { type: "Value", value: 4 },
            },
          ],
          type: "Array",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = [1, 2, 3, 4] as const;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen doesn't infer tuples
        TypegenQueryResult<typeof query>
      >();
    });

    it('{"foo":"bar"}+{"baz":"qux"}', async () => {
      const query = '{"foo":"bar"}+{"baz":"qux"}';

      const tree = parse(query);

      const expectedTree = {
        left: {
          attributes: [
            {
              name: "foo",
              type: "ObjectAttributeValue",
              value: { type: "Value", value: "bar" },
            },
          ],
          type: "Object",
        },
        op: "+",
        right: {
          attributes: [
            {
              name: "baz",
              type: "ObjectAttributeValue",
              value: { type: "Value", value: "qux" },
            },
          ],
          type: "Object",
        },
        type: "OpCall",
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

    it('dateTime("2023-09-06T09:39:45.496Z")+5', async () => {
      const query = 'dateTime("2023-09-06T09:39:45.496Z")+5';

      const tree = parse(query);

      const expectedTree = {
        left: {
          args: [{ type: "Value", value: "2023-09-06T09:39:45.496Z" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "dateTime",
          namespace: "global",
          type: "FuncCall",
        },
        op: "+",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual({
        ...expectedTree,
        left: { ...expectedTree.left, func: expect.any(Function) },
      });
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = new DateTime(new Date("2023-09-06T09:39:50.496Z"));

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen doesn't support DateTime math
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("-", () => {
    it("4-5", async () => {
      const query = "4-5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "-",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = -1 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer number
        TypegenQueryResult<typeof query>
      >();
    });

    it('dateTime("2023-09-06T09:39:45.496Z")-dateTime("2023-09-06T09:39:45.496Z")', async () => {
      const query =
        'dateTime("2023-09-06T09:39:45.496Z")-dateTime("2023-09-06T09:39:45.496Z")';

      const tree = parse(query);

      const expectedTree = {
        left: {
          args: [{ type: "Value", value: "2023-09-06T09:39:45.496Z" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "dateTime",
          namespace: "global",
          type: "FuncCall",
        },
        op: "-",
        right: {
          args: [{ type: "Value", value: "2023-09-06T09:39:45.496Z" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "dateTime",
          namespace: "global",
          type: "FuncCall",
        },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual({
        ...expectedTree,
        left: { ...expectedTree.left, func: expect.any(Function) },
        right: { ...expectedTree.right, func: expect.any(Function) },
      });
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 0 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen doesn't support DateTime math
        TypegenQueryResult<typeof query>
      >();
    });

    it('dateTime("2023-09-06T09:39:45.496Z")-5', async () => {
      const query = 'dateTime("2023-09-06T09:39:45.496Z")-5';

      const tree = parse(query);

      const expectedTree = {
        left: {
          args: [{ type: "Value", value: "2023-09-06T09:39:45.496Z" }],
          func: (() => {}) as unknown as GroqFunction,
          name: "dateTime",
          namespace: "global",
          type: "FuncCall",
        },
        op: "-",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual({
        ...expectedTree,
        left: { ...expectedTree.left, func: expect.any(Function) },
      });
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = new DateTime(new Date("2023-09-06T09:39:40.496Z"));

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen doesn't support DateTime math
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("*", () => {
    it("4*5", async () => {
      const query = "4*5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "*",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 20 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer number
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("/", () => {
    it("4/5", async () => {
      const query = "4/5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "/",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 0.8 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer number
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("%", () => {
    it("4%5", async () => {
      const query = "4%5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "%",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 4 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer number
        TypegenQueryResult<typeof query>
      >();
    });
  });

  describe("**", () => {
    it("4**5", async () => {
      const query = "4**5";

      const tree = parse(query);

      const expectedTree = {
        left: { type: "Value", value: 4 },
        op: "**",
        right: { type: "Value", value: 5 },
        type: "OpCall",
      } as const;

      expect(tree).toStrictEqual(expectedTree);
      expectType<Parse<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedTree>
      >();

      const result = await (await evaluate(tree)).get();

      const expectedResult = 1024 as number;

      expect(result).toStrictEqual(expectedResult);
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        WritableDeep<typeof expectedResult>
      >();
      expectType<ExecuteQuery<typeof query>>().toStrictEqual<
        // @ts-expect-error -- TODO typegen evaluates literals, we only infer number
        TypegenQueryResult<typeof query>
      >();
    });
  });
});
