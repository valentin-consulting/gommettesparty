import type { IsoDate } from '@gommettesparty/toolbox/models/isoDate.js'

export type Subplayer = {
  id: string
  name: string
  isBookable: boolean
  createdAt: IsoDate
}
