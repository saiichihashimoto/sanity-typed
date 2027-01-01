import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { TypegenSchemaValues } from "@sanity-typed/typegen-jest";

import { defineArrayMember, defineConfig, defineField, defineType } from ".";
import type { InferSchemaValues } from ".";

describe("validation", () => {
  describe("defineType", () => {
    it("ignores validations with warning()", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "bar",
                      type: "boolean",
                      validation: (Rule) => Rule.required().warning(),
                    }),
                  ],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        { _key: string; bar?: boolean }[]
      >();
      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        // @ts-expect-error -- TODO typegen ignores warning(), so it thinks the field is required
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });

    it("removes required() with optional()", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "bar",
                      type: "boolean",
                      validation: (Rule) => Rule.required().optional(),
                    }),
                  ],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });

    it("uses validations in arrays", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "bar",
                      type: "boolean",
                      validation: (Rule) => [Rule.required()],
                    }),
                  ],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });

    it("handles warning() and not warning() in the same array", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "bar",
                      type: "boolean",
                      validation: (Rule) => [
                        Rule.required(),
                        Rule.required().warning(),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        TypegenSchemaValues<typeof config>["foo"]
      >();
    });
  });
});
