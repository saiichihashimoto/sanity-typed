/**
 * What sanity's typegen generates for `config`, keyed by schema name. Mirrors `InferSchemaValues`.
 *
 * Only jest knows the actual type (see transformer.cjs), everywhere else this is a placeholder.
 *
 * @example
 * expectType<InferSchemaValues<typeof config>["foo"]>().toEqual<
 *   TypegenSchemaValues<typeof config>["foo"]
 * >();
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- transformer.cjs uses it
export interface TypegenSchemaValues<TConfig> {
  [name: string]: any;
}

/**
 * What sanity's typegen generates for `query`. Mirrors `ExecuteQuery`, including its scope.
 *
 * typegen can't be given a scope (ie its parameters are always `unknown`), so those run its evaluator ourselves. Also, it
 * doesn't have tuples, so they're arrays.
 *
 * Only jest knows the actual type (see transformer.cjs), everywhere else this is a placeholder.
 *
 * @example
 * expectType<ExecuteQuery<typeof query>>().toEqual<
 *   TypegenQueryResult<typeof query>
 * >();
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- transformer.cjs uses it
export type TypegenQueryResult<TQuery, TScope = never> = any;
