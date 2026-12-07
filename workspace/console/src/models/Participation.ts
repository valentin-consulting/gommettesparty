export const participationRoles = ['Manager', 'Player', 'Subplayer'] as const

export type ParticipationRole = (typeof participationRoles)[number]

export type Participation = {
  id: string
  role: ParticipationRole
  name: string
}
