import type { IsoDate } from '@gommettesparty/toolbox/models/isoDate.js'

export type DiscoveredSticker = {
  id: string
  discovered: true
  code: string
  color: string
  location: string | null
  discoveredAt: IsoDate
}

export type HiddenSticker = {
  id: string
  discovered: false
  color: string
}

export type Sticker = DiscoveredSticker | HiddenSticker
