import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { TypegenSchemaValues } from "@sanity-typed/typegen-jest";

import { defineArrayMember, defineConfig, defineField, defineType } from ".";
import type { InferSchemaValues } from ".";
import type { referenced } from "./internal";

describe("reference", () => {
  it("#299 object -> array -> reference", () => {
    // https://github.com/saiichihashimoto/sanity-typed/issues/299
    const config = defineConfig({
      dataset: "dataset",
      projectId: "projectId",
      schema: {
        types: [
          defineType({
            name: "project",
            type: "document",
            fields: [defineField({ name: "baz", type: "boolean" })],
          }),
          defineType({
            title: "Project slider",
            name: "section.projectSlider",
            type: "object",
            fields: [
              defineField({ type: "string", name: "title" }),
              defineField({
                title: "Projects",
                name: "projects",
                type: "array",
                validation: (Rule) => Rule.min(3),
                of: [
                  defineArrayMember({
                    type: "reference",
                    to: [{ type: "project" as const }],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    });

    expectType<
      InferSchemaValues<typeof config>["section.projectSlider"]
    >().toEqual<
      // @ts-expect-error -- TODO https://github.com/saiichihashimoto/sanity-typed/issues/999
      TypegenSchemaValues<typeof config>["section.projectSlider"]
    >();
  });

  describe("defineArrayMember", () => {
    it("infers ReferenceValue", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "reference",
                  to: [{ type: "other" as const }],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"][number]>().toEqual<
        // @ts-expect-error -- TODO https://github.com/saiichihashimoto/sanity-typed/issues/999
        TypegenSchemaValues<typeof config>["foo"][number]
      >();
    });

    it("infers ReferenceValue from readonly list", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "reference",
                  to: [{ type: "other" }] as const,
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"][number]>().toEqual<
        // @ts-expect-error -- TODO https://github.com/saiichihashimoto/sanity-typed/issues/999
        TypegenSchemaValues<typeof config>["foo"][number]
      >();
    });

    it("overwrites `_type` with `name`", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  name: "bar",
                  type: "reference",
                  to: [{ type: "other" as const }],
                }),
              ],
            }),
          ],
        },
      });

      expectType<
        InferSchemaValues<typeof config>["foo"][number]["_type"]
      >().toStrictEqual<"bar">();
      expectType<
        InferSchemaValues<typeof config>["foo"][number]["_type"]
      >().toStrictEqual<
        // @ts-expect-error -- TODO typegen ignores the array member's name
        TypegenSchemaValues<typeof config>["foo"][number]["_type"]
      >();
    });

    it("adds weak fields", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "reference",
                  weak: true,
                  to: [{ type: "other" as const }],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"][number]>().toEqual<{
        _key: string;
        _ref: string;
        _strengthenOnPublish?: {
          template?: {
            id: string;
            params: { [key: string]: boolean | number | string };
          };
          type: string;
          weak?: boolean;
        };
        _type: "reference";
        _weak?: true;
        [referenced]: "other";
      }>();
      expectType<InferSchemaValues<typeof config>["foo"][number]>().toEqual<
        // @ts-expect-error -- TODO typegen doesn't have _strengthenOnPublish
        TypegenSchemaValues<typeof config>["foo"][number]
      >();
    });
  });

  describe("defineField", () => {
    it("infers ReferenceValue", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "object",
              fields: [
                defineField({
                  name: "bar",
                  type: "reference",
                  validation: (Rule) => Rule.required(),
                  to: [{ type: "other" as const }],
                }),
              ],
            }),
          ],
        },
      });

      expectType<
        InferSchemaValues<typeof config>["foo"]["bar"]
      >().toStrictEqual<
        // @ts-expect-error -- TODO https://github.com/saiichihashimoto/sanity-typed/issues/999
        TypegenSchemaValues<typeof config>["foo"]["bar"]
      >();
    });

    it("infers ReferenceValue from readonly list", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "object",
              fields: [
                defineField({
                  name: "bar",
                  type: "reference",
                  validation: (Rule) => Rule.required(),
                  to: [{ type: "other" }] as const,
                }),
              ],
            }),
          ],
        },
      });

      expectType<
        InferSchemaValues<typeof config>["foo"]["bar"]
      >().toStrictEqual<
        // @ts-expect-error -- TODO https://github.com/saiichihashimoto/sanity-typed/issues/999
        TypegenSchemaValues<typeof config>["foo"]["bar"]
      >();
    });

    it("adds weak fields", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "object",
              fields: [
                defineField({
                  name: "bar",
                  type: "reference",
                  weak: true,
                  validation: (Rule) => Rule.required(),
                  to: [{ type: "other" as const }],
                }),
              ],
            }),
          ],
        },
      });

      expectType<
        InferSchemaValues<typeof config>["foo"]["bar"]
      >().toStrictEqual<{
        _ref: string;
        _strengthenOnPublish?: {
          template?: {
            id: string;
            params: { [key: string]: boolean | number | string };
          };
          type: string;
          weak?: boolean;
        };
        _type: "reference";
        _weak?: true;
        [referenced]: "other";
      }>();
      expectType<
        InferSchemaValues<typeof config>["foo"]["bar"]
      >().toStrictEqual<
        // @ts-expect-error -- TODO typegen doesn't have _strengthenOnPublish
        TypegenSchemaValues<typeof config>["foo"]["bar"]
      >();
    });
  });

  describe("defineType", () => {
    it("infers ReferenceValue", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "reference",
              to: [{ type: "other" as const }],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<{
        _ref: string;
        _type: "foo";
        [referenced]: "other";
      }>();
      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        // @ts-expect-error -- TODO typegen ignores the type's name and what it refers to, but we don't have _weak https://github.com/saiichihashimoto/sanity-typed/issues/999
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });

    it("infers ReferenceValue from readonly list", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "reference",
              to: [{ type: "other" }] as const,
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<{
        _ref: string;
        _type: "foo";
        [referenced]: "other";
      }>();
      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        // @ts-expect-error -- TODO typegen ignores the type's name and what it refers to, but we don't have _weak https://github.com/saiichihashimoto/sanity-typed/issues/999
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });

    it("overwrites `_type` with defineArrayMember `name`", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "reference",
              to: [{ type: "other" as const }],
            }),
            defineType({
              name: "bar",
              type: "array",
              of: [defineArrayMember({ name: "bar", type: "foo" })],
            }),
          ],
        },
      });

      expectType<
        InferSchemaValues<typeof config>["bar"][number]["_type"]
      >().toStrictEqual<"bar">();
      expectType<
        InferSchemaValues<typeof config>["bar"][number]["_type"]
      >().toStrictEqual<
        // @ts-expect-error -- TODO typegen ignores the array member's name
        TypegenSchemaValues<typeof config>["bar"][number]["_type"]
      >();
    });

    it("adds weak fields", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "other",
              type: "document",
              fields: [defineField({ name: "baz", type: "boolean" })],
            }),
            defineType({
              name: "foo",
              type: "reference",
              weak: true,
              to: [{ type: "other" as const }],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<{
        _ref: string;
        _strengthenOnPublish?: {
          template?: {
            id: string;
            params: { [key: string]: boolean | number | string };
          };
          type: string;
          weak?: boolean;
        };
        _type: "foo";
        _weak?: true;
        [referenced]: "other";
      }>();
      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        // @ts-expect-error -- TODO typegen doesn't have _strengthenOnPublish
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });
  });
});
