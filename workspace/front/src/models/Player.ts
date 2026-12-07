import type { IsoDate } from '@gommettesparty/toolbox/models/isoDate.js'

export type Player = {
  id: string
  name: string
  isBookable: boolean
  createdAt: IsoDate
}
