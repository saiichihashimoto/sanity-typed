import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { ExecuteQuery } from "@sanity-typed/groq";
import type { ScopeFromPartialContext } from "@sanity-typed/groq/src/internal";
import type { DocumentValues, InferSchemaValues } from "@sanity-typed/types";

import type { config, queries } from "./fixture";
import type * as Typegen from "./typegen.generated";

type Result<TName extends keyof typeof queries> = ExecuteQuery<
  (typeof queries)[TName],
  ScopeFromPartialContext<{
    dataset: DocumentValues<InferSchemaValues<typeof config>>[];
  }>
>;

describe("groq", () => {
  it("projection", () => {
    expectType<Result<"Projection">>().toEqual<Typegen.ProjectionResult>();
  });

  it("dereference", () => {
    expectType<Result<"Dereference">>().toEqual<Typegen.DereferenceResult>();
  });

  it("count()", () => {
    expectType<Result<"Count">>().toEqual<Typegen.CountResult>();
  });

  // Known differences. When one of these fails, we're in parity: drop the `.not`.
  it("optional attribute (ours has undefined, should be null)", () => {
    expectType<
      Result<"OptionalAttribute">
    >().not.toEqual<Typegen.OptionalAttributeResult>();
  });

  it("coalesce() with optional (ours has null, shouldn't)", () => {
    expectType<
      Result<"OptionalCoalesce">
    >().not.toEqual<Typegen.OptionalCoalesceResult>();
  });

  it("math with optional (ours is only null, should have number)", () => {
    expectType<
      Result<"OptionalMath">
    >().not.toEqual<Typegen.OptionalMathResult>();
  });
});
