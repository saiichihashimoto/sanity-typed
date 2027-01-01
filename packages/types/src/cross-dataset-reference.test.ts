import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { TypegenSchemaValues } from "@sanity-typed/typegen-jest";

import { defineArrayMember, defineConfig, defineField, defineType } from ".";
import type { InferSchemaValues } from ".";

describe("crossDatasetReference", () => {
  describe("defineArrayMember", () => {
    it("infers CrossDatasetReferenceValue", () => {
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
                  type: "crossDatasetReference",
                  dataset: "dataset",
                  to: [
                    { type: "other", preview: { select: { title: "title" } } },
                  ],
                }),
              ],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"][number]>().toEqual<{
        _dataset: string;
        _key: string;
        _projectId: string;
        _ref: string;
        _type: "crossDatasetReference";
        _weak?: boolean;
      }>();
      expectType<InferSchemaValues<typeof config>["foo"][number]>().toEqual<
        // @ts-expect-error -- TODO typegen doesn't support crossDatasetReference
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
              name: "foo",
              type: "array",
              of: [
                defineArrayMember({
                  name: "bar",
                  type: "crossDatasetReference",
                  dataset: "dataset",
                  to: [
                    { type: "other", preview: { select: { title: "title" } } },
                  ],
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
        // @ts-expect-error -- TODO typegen doesn't support crossDatasetReference
        TypegenSchemaValues<typeof config>["foo"][number]["_type"]
      >();
    });
  });

  describe("defineField", () => {
    it("infers CrossDatasetReferenceValue", () => {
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
                  type: "crossDatasetReference",
                  validation: (Rule) => Rule.required(),
                  dataset: "dataset",
                  to: [
                    { type: "other", preview: { select: { title: "title" } } },
                  ],
                }),
              ],
            }),
          ],
        },
      });

      expectType<
        InferSchemaValues<typeof config>["foo"]["bar"]
      >().toStrictEqual<{
        _dataset: string;
        _projectId: string;
        _ref: string;
        _type: "crossDatasetReference";
        _weak?: boolean;
      }>();
      expectType<
        InferSchemaValues<typeof config>["foo"]["bar"]
      >().toStrictEqual<
        // @ts-expect-error -- TODO typegen doesn't support crossDatasetReference
        TypegenSchemaValues<typeof config>["foo"]["bar"]
      >();
    });
  });

  describe("defineType", () => {
    it("infers CrossDatasetReferenceValue", () => {
      const config = defineConfig({
        dataset: "dataset",
        projectId: "projectId",
        schema: {
          types: [
            defineType({
              name: "foo",
              type: "crossDatasetReference",
              dataset: "dataset",
              to: [{ type: "other", preview: { select: { title: "title" } } }],
            }),
          ],
        },
      });

      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<{
        _dataset: string;
        _projectId: string;
        _ref: string;
        _type: "foo";
        _weak?: boolean;
      }>();
      expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
        // @ts-expect-error -- TODO typegen doesn't support crossDatasetReference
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
              name: "foo",
              type: "crossDatasetReference",
              dataset: "dataset",
              to: [{ type: "other", preview: { select: { title: "title" } } }],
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
        // @ts-expect-error -- TODO typegen doesn't support crossDatasetReference
        TypegenSchemaValues<typeof config>["bar"][number]["_type"]
      >();
    });
  });
});
