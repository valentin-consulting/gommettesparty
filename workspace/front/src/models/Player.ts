import type { IsoDate } from '@gommettesparty/toolbox/models/isoDate.js'

export type Player = {
  id: string
  name: string
  color: string
  initial: string
  booking: 'me' | 'other' | null
  hasSeenInstructions: boolean
  createdAt: IsoDate
}
