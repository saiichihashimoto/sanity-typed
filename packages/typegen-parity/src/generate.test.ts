import { describe, expect, it } from "@jest/globals";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { SchemaTypeDefinition } from "sanity";

import { config, queries } from "./fixture";
import { generate } from "./generate";

const generatedPath = path.resolve("src", "typegen.generated.ts");

describe("typegen.generated.ts", () => {
  it("is what sanity generates", async () => {
    const generated = generate(
      config.schema!.types as SchemaTypeDefinition[],
      queries
    );

    if (process.env.UPDATE_TYPEGEN) {
      await writeFile(generatedPath, generated);
    }

    await expect(readFile(generatedPath, "utf8")).resolves.toBe(generated);
  });
});
