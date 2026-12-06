export class Dispatchable<Payload = void> {
  name: string
  constructor(name: string) {
    this.name = name
  }
}

type Listener<Payload> = (payload: Payload) => void

const listeners = new Map<Dispatchable<unknown>, Set<Listener<unknown>>>()

export function dispatch<Payload>(d: Dispatchable<Payload>, payload: Payload) {
  const set = listeners.get(d as Dispatchable<unknown>)
  if (!set) return
  for (const listener of [...set]) {
    ;(listener as Listener<Payload>)(payload)
  }
}

export function on<Payload>(
  d: Dispatchable<Payload>,
  cb: (payload: Payload) => void,
) {
  const key = d as Dispatchable<unknown>
  const set = listeners.get(key) ?? new Set()
  listeners.set(key, set)
  set.add(cb as Listener<unknown>)
  return () => {
    set.delete(cb as Listener<unknown>)
  }
}
