import type { Replace } from "type-fest";

type Repeat<
  TTemplate extends string,
  TSeparator extends string,
  TCount extends number,
  _Indices extends null[] = [],
  _Result extends string = "",
> = _Indices["length"] extends TCount
  ? _Result
  : Repeat<
      TTemplate,
      TSeparator,
      TCount,
      [..._Indices, null],
      `${_Result}${_Indices extends [] ? "" : TSeparator}${Replace<TTemplate, "#", `${_Indices["length"]}`, { all: true }>}`
    >;

/**
 * Joins `count` copies of `template`, replacing `#` with the index.
 * Used to ensure recursive types are tail recursive, otherwise long queries hit "Type instantiation is excessively deep and possibly infinite".
 */
export const repeat = <
  const TTemplate extends string,
  const TSeparator extends string,
  const TCount extends number,
>(
  template: TTemplate,
  separator: TSeparator,
  count: TCount
) =>
  Array.from({ length: count }, (_, index) =>
    template.replaceAll("#", `${index}`)
  ).join(separator) as Repeat<TTemplate, TSeparator, TCount>;
