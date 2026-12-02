class Dispatchable<Payload = void> {}

const httpRequestEnded = new Dispatchable()

export function dispatch<Payload>(d: Dispatchable<Payload>, payload: Payload) {}

export function on<Payload>(
  d: Dispatchable<Payload>,
  cb: (payload: Payload) => void,
) {}
