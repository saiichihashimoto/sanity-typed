import { describe, expect, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";
import { evaluate, parse } from "groq-js";
import type { Replace } from "type-fest";

import type { ExecuteQuery, Parse } from ".";
import type { ScopeFromPartialContext } from "./internal";

type Repeat<
  TTemplate extends string,
  TSeparator extends string,
  TCount extends number,
  _Indices extends null[] = [],
  _Result extends string = "",
> = _Indices["length"] extends TCount
  ? _Result
  : Repeat<
      TTemplate,
      TSeparator,
      TCount,
      [..._Indices, null],
      `${_Result}${_Indices extends [] ? "" : TSeparator}${Replace<TTemplate, "#", `${_Indices["length"]}`, { all: true }>}`
    >;

/**
 * Joins `count` copies of `template`, replacing `#` with the index.
 */
const repeat = <
  const TTemplate extends string,
  const TSeparator extends string,
  const TCount extends number,
>(
  template: TTemplate,
  separator: TSeparator,
  count: TCount
) =>
  Array.from({ length: count }, (_, index) =>
    template.replaceAll("#", `${index}`)
  ).join(separator) as Repeat<TTemplate, TSeparator, TCount>;

// Recursive types need to be tail recursive, otherwise these hit "Type instantiation is excessively deep and possibly infinite".
describe("limits", () => {
  it("projection with attribute access", () => {
    const query = `*{${repeat('"f#":o.a#', ",", 50)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("projection with dereferences", () => {
    const query = `*{${repeat('"f#":o.a#->name', ",", 25)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 25);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<25>();
  });

  it("projection with nested projections", () => {
    const query = `*{${repeat('"f#":a#{b}', ",", 50)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("projection with operators", () => {
    const query = `*{${repeat('"f#":a==b#', ",", 50)}}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("projection with whitespace", () => {
    const query = `*{\n${repeat('  "f#": a#', ",\n", 50)}\n}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 50);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<50>();
  });

  it("array elements", () => {
    const query = `[${repeat("a#", ",", 50)}]` as const;

    expect(parse(query)).toHaveProperty("elements.length", 50);
    expectType<Parse<typeof query>["elements"]["length"]>().toStrictEqual<50>();
  });

  it("function arguments", () => {
    const query = `coalesce(${repeat("a#", ",", 50)})` as const;

    expect(parse(query)).toHaveProperty("args.length", 50);
    expectType<Parse<typeof query>["args"]["length"]>().toStrictEqual<50>();
  });

  it("order arguments", () => {
    const query = `*|order(${repeat("a# asc", ",", 50)})` as const;

    expect(parse(query)).toHaveProperty("args.length", 50);
    expectType<Parse<typeof query>["args"]["length"]>().toStrictEqual<50>();
  });

  it("select alternatives", () => {
    const query = `select(${repeat("a#=>#", ",", 50)})` as const;

    expect(parse(query)).toHaveProperty("alternatives.length", 50);
    expectType<
      Parse<typeof query>["alternatives"]["length"]
    >().toStrictEqual<50>();
  });

  it("&& operands", () => {
    const query = repeat("a#", "&&", 50);

    expect(parse(query)).toHaveProperty("right.name", "a49");
    expectType<Parse<typeof query>["right"]["name"]>().toStrictEqual<"a49">();
  });

  it("|| operands", () => {
    const query = repeat("a#", "||", 50);

    expect(parse(query)).toHaveProperty("right.name", "a49");
    expectType<Parse<typeof query>["right"]["name"]>().toStrictEqual<"a49">();
  });

  it("&& operands with comparisons", () => {
    const query = `*[${repeat('a#=="x"', "&&", 25)}]` as const;

    expect(parse(query)).toHaveProperty("expr.right.left.name", "a24");
    expectType<
      Parse<typeof query>["expr"]["right"]["left"]["name"]
    >().toStrictEqual<"a24">();
  });

  it("attribute access", () => {
    const query = repeat("a#", ".", 25);

    expect(parse(query)).toHaveProperty("name", "a24");
    expectType<Parse<typeof query>["name"]>().toStrictEqual<"a24">();
  });

  it("dereferences", () => {
    const query = `a${repeat("->", "", 20)}` as const;

    expect(parse(query)).toHaveProperty("type", "Deref");
    expectType<Parse<typeof query>["type"]>().toStrictEqual<"Deref">();
  });

  it("filters", () => {
    const query = `*${repeat("[a==#]", "", 12)}` as const;

    expect(parse(query)).toHaveProperty("expr.right.value", 11);
    expectType<
      Parse<typeof query>["expr"]["right"]["value"]
    >().toStrictEqual<11>();
  });

  it("projections", () => {
    const query = `*${repeat("{a#}", "", 50)}` as const;

    expect(parse(query)).toHaveProperty("expr.expr.attributes.length", 1);
    expectType<
      Parse<typeof query>["expr"]["expr"]["attributes"]["length"]
    >().toStrictEqual<1>();
  });

  it("escaped quotes", () => {
    const query = `"${repeat('\\"', "", 50)}"` as const;

    expect(parse(query)).toHaveProperty("type", "Value");
    expectType<Parse<typeof query>["type"]>().toStrictEqual<"Value">();
  });

  it("single quotes", () => {
    const query = `[${repeat("'a #'", ", ", 50)}]` as const;

    expect(parse(query)).toHaveProperty("elements.length", 50);
    expectType<Parse<typeof query>["elements"]["length"]>().toStrictEqual<50>();
  });

  it("evaluates filters over many documents", async () => {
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
  });

  it("evaluates select with many alternatives", async () => {
    const query = `select(${repeat("false=>#", ",", 50)},"fallback")` as const;

    const result = await (await evaluate(parse(query))).get();

    expect(result).toBe("fallback");
    expectType<ExecuteQuery<typeof query>>().toStrictEqual<"fallback">();
  });
});
