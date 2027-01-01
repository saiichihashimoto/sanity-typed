import type { Config } from "jest";

const config: Config = {
  fakeTimers: { enableGlobally: true, now: 1696486441293 },
  passWithNoTests: true,
  // sanity is ESM-only, so these run as native ESM (test script sets --experimental-vm-modules)
  preset: "ts-jest/presets/default-esm",
  restoreMocks: true,
  testMatch: ["**/?(*.)+(spec|test).[jt]s?(x)"],
  verbose: true,
  modulePaths: ["."],
  transform: {
    "^.+\\.m?tsx?$": ["@sanity-typed/typegen-jest", { useESM: true }],
  },
  moduleNameMapper: {
    "^lodash/fp$": "<rootDir>/../../jest.lodash-fp.mjs",
    "^@portabletext-typed/([^/]+)/src/(.*)$":
      "<rootDir>/../../packages/pt-$1/src/$2",
    "^@portabletext-typed/([^/]*)$": "<rootDir>/../../packages/pt-$1/src",
    "^@sanity-typed/([^/]+)/src/(.*)$": "<rootDir>/../../packages/$1/src/$2",
    "^@sanity-typed/([^/]*)$": "<rootDir>/../../packages/$1/src",
  },
};

export default config;
