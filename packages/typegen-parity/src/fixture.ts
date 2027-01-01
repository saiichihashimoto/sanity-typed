import {
  defineArrayMember,
  defineConfig,
  defineField,
  defineType,
} from "@sanity-typed/types";

// After changing anything in here, run `npm run generate`

export const config = defineConfig({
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
          defineField({ name: "age", type: "number" }),
          defineField({
            name: "role",
            type: "string",
            options: { list: ["admin", "user"] },
          }),
          defineField({
            name: "pets",
            type: "array",
            of: [
              defineArrayMember({
                name: "pet",
                type: "object",
                fields: [defineField({ name: "nickname", type: "string" })],
              }),
            ],
          }),
        ],
      }),
      defineType({
        name: "post",
        type: "document",
        fields: [
          defineField({ name: "slug", type: "slug" }),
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

export const queries = {
  Projection: '*[_type == "person"]{name, age}',
  Dereference: '*[_type == "post"]{"author": author->name}',
  Count: 'count(*[_type == "person"])',
  OptionalAttribute: '*[_type == "person"].role',
  OptionalCoalesce: '*[_type == "person"]{"value": coalesce(age, 0)}',
  OptionalMath: '*[_type == "person"]{"value": age + 1}',
} as const;
