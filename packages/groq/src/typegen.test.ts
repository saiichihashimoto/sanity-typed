import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { TypegenQueryResult } from "@sanity-typed/typegen-jest";
import { defineConfig, defineField, defineType } from "@sanity-typed/types";
import type { DocumentValues, InferSchemaValues } from "@sanity-typed/types";

import type { ExecuteQuery } from ".";
import type { ScopeFromPartialContext } from "./internal";

describe("typegen", () => {
  it("dereference", () => {
    const config = defineConfig({
      dataset: "dataset",
      projectId: "projectId",
      schema: {
        types: [
          defineType({
            name: "person",
            type: "document",
            fields: [
              defineField({
                name: "name",
                type: "string",
                validation: (Rule) => Rule.required(),
              }),
            ],
          }),
          defineType({
            name: "post",
            type: "document",
            fields: [
              defineField({
                name: "author",
                type: "reference",
                validation: (Rule) => Rule.required(),
                to: [{ type: "person" as const }],
              }),
            ],
          }),
        ],
      },
    });

    const query = '*[_type == "post"]{"author": author->name}';

    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: DocumentValues<InferSchemaValues<typeof config>>[];
        }>
      >
    >().toEqual<TypegenQueryResult<typeof query, typeof config>>();
  });

  // Known difference: ours is only null, should be number | null. This fails when it is fixed, then drop the `.not`.
  it("math with optional", () => {
    const config = defineConfig({
      dataset: "dataset",
      projectId: "projectId",
      schema: {
        types: [
          defineType({
            name: "person",
            type: "document",
            fields: [defineField({ name: "age", type: "number" })],
          }),
        ],
      },
    });

    const query = '*[_type == "person"]{"value": age + 1}';

    expectType<
      ExecuteQuery<
        typeof query,
        ScopeFromPartialContext<{
          dataset: DocumentValues<InferSchemaValues<typeof config>>[];
        }>
      >
    >().not.toEqual<TypegenQueryResult<typeof query, typeof config>>();
  });
});
