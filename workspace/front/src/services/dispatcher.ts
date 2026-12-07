import Dispatcher, {
  Dispatchable,
} from '@gommettesparty/toolbox/events/index.js'

const dispatcher = new Dispatcher()
export const httpRequestEnded = new Dispatchable('httpRequestEnded')

export default dispatcher
