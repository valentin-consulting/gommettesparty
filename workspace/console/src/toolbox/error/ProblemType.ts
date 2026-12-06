export const ProblemType = {
  RulesProblem: 'RulesProblem',
} as const

export type ProblemType = (typeof ProblemType)[keyof typeof ProblemType]
