import { describe, it } from "@jest/globals";
import { expectType } from "@saiichihashimoto/test-utils";

import type { InferSchemaValues } from "@sanity-typed/types";

import type { config } from "./fixture";
import type * as Typegen from "./typegen.generated";

type Values = InferSchemaValues<typeof config>;

describe("schema", () => {
  it("document", () => {
    expectType<Values["person"]>().toEqual<Typegen.Person>();
  });

  // Known differences. When one of these fails, we're in parity: drop the `.not`.
  it("slug (typegen has `source`)", () => {
    expectType<Values["post"]["slug"]>().not.toEqual<Typegen.Post["slug"]>();
  });
});
