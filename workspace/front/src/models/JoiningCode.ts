import type { Game } from './Game.js'
import type { Player } from './Player.js'
import type { Subplayer } from './Subplayer.js'

export type JoiningCode = {
  game: Game
  players: Array<Player>
  subplayers: Array<Subplayer>
}
