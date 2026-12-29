import { describe, expect, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { SanityClient } from "@sanity-typed/client";
import type { ReferenceValue } from "@sanity-typed/types";
import type { AnySanityDocument } from "@sanity-typed/types/src/internal";

import { createClient } from ".";

type Bar = AnySanityDocument & { _type: "bar"; name: string };

type Foo = AnySanityDocument & {
  _type: "foo";
  bar: ReferenceValue<"bar">;
  bars?: (ReferenceValue<"bar"> & { _key: string })[];
};

interface Values {
  bar: Bar;
  foo: Foo;
}

const barDoc = {
  _createdAt: "_createdAt",
  _id: "bar-id",
  _rev: "_rev",
  _type: "bar" as const,
  _updatedAt: "_updatedAt",
  name: "bar",
};

const fooBase = {
  _createdAt: "_createdAt",
  _id: "foo-id",
  _rev: "_rev",
  _type: "foo" as const,
  _updatedAt: "_updatedAt",
};

// https://github.com/saiichihashimoto/sanity-typed/issues/939
describe("#939 references in documents", () => {
  it("accepts a reference without the referenced symbol", async () => {
    const result = await createClient<Values>({
      documents: [
        barDoc,
        { ...fooBase, bar: { _type: "reference", _ref: "bar-id" } },
      ],
    }).fetch('*[_type == "foo"]');

    // The symbol is still in the result, since it's what types dereferencing
    expectType<typeof result>().toEqual<Foo[]>();
    expect(result).toStrictEqual([
      { ...fooBase, bar: { _type: "reference", _ref: "bar-id" } },
    ]);
  });

  it("accepts references inside arrays without the referenced symbol", async () => {
    const result = await createClient<Values>({
      documents: [
        barDoc,
        {
          ...fooBase,
          bar: { _type: "reference", _ref: "bar-id" },
          bars: [{ _key: "key", _type: "reference", _ref: "bar-id" }],
        },
      ],
    }).fetch('*[_type == "foo"]');

    expectType<typeof result>().toEqual<Foo[]>();
    expect(result).toStrictEqual([
      {
        ...fooBase,
        bar: { _type: "reference", _ref: "bar-id" },
        bars: [{ _key: "key", _type: "reference", _ref: "bar-id" }],
      },
    ]);
  });

  it("accepts references from a function returning a promise", async () => {
    const result = await createClient<Values>({
      documents: async () =>
        await Promise.resolve([
          barDoc,
          { ...fooBase, bar: { _type: "reference" as const, _ref: "bar-id" } },
        ]),
    }).fetch('*[_type == "foo"]');

    expectType<typeof result>().toEqual<Foo[]>();
    expect(result).toStrictEqual([
      { ...fooBase, bar: { _type: "reference", _ref: "bar-id" } },
    ]);
  });

  it("accepts weak references without requiring _weak", async () => {
    type WeakFoo = AnySanityDocument & {
      _type: "foo";
      bar: ReferenceValue<"bar", true>;
    };

    const result = await createClient<{ bar: Bar; foo: WeakFoo }>({
      documents: [
        barDoc,
        { ...fooBase, bar: { _type: "reference", _ref: "bar-id" } },
        {
          ...fooBase,
          _id: "foo-id-2",
          bar: { _type: "reference", _ref: "bar-id", _weak: true },
        },
      ],
    }).fetch('*[_type == "foo"]');

    expectType<typeof result>().toEqual<WeakFoo[]>();
    expect(result).toStrictEqual([
      { ...fooBase, bar: { _type: "reference", _ref: "bar-id" } },
      {
        ...fooBase,
        _id: "foo-id-2",
        bar: { _type: "reference", _ref: "bar-id", _weak: true },
      },
    ]);
  });

  it("infers the referenced document when dereferencing", async () => {
    const result = await createClient<Values>({
      documents: [
        barDoc,
        { ...fooBase, bar: { _type: "reference", _ref: "bar-id" } },
      ],
    }).fetch('*[_type == "foo"]{ "bar": bar-> }');

    expectType<typeof result>().toEqual<{ bar: Bar }[]>();
    expect(result).toStrictEqual([{ bar: barDoc }]);
  });

  it("still rejects a reference without _ref", () => {
    const client = createClient<Values>({
      documents: [
        // @ts-expect-error -- EXPECTED _ref is required
        { ...fooBase, bar: { _type: "reference" } },
      ],
    });

    expectType<typeof client>().toEqual<SanityClient<Bar | Foo>>();
    expect(client).toBeDefined();
  });
});
