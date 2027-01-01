import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { TypegenSchemaValues } from "@sanity-typed/typegen-jest";

import { defineArrayMember, defineConfig, defineField, defineType } from ".";
import type { InferSchemaValues } from ".";

describe("specific issues", () => {
  it("#589 object -> array -> block -> object -> field", async () => {
    const config = defineConfig({
      dataset: "dataset",
      projectId: "projectId",
      schema: {
        types: [
          defineType({
            name: "foo",
            type: "object",
            fields: [
              defineField({
                name: "bar",
                type: "array",
                of: [
                  defineArrayMember({
                    name: "baz",
                    type: "block",
                    marks: {
                      annotations: [
                        defineArrayMember({
                          name: "qux",
                          type: "object",
                          fields: [
                            defineField({ name: "quux", type: "string" }),
                          ],
                        }),
                      ],
                    },
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    });

    expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
      // @ts-expect-error -- TODO https://github.com/saiichihashimoto/sanity-typed/issues/997
      TypegenSchemaValues<typeof config>["foo"]
    >();
  });
});
