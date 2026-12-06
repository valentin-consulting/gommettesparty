export type PathParamsBase = Record<string, string>
export type NoPathParams = {}
export type AnyPathParams = any

export type QueryParamsBase = Record<string, string>
export type NoQueryParams = {}
export type AnyQueryParams = any

export type Inherit<Parent, Own> = unknown extends Parent
  ? Own
  : unknown extends Own
    ? Parent
    : Parent & Own
