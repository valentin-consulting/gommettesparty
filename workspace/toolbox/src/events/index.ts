// @ts-expect-error Payload brands the event for dispatch and on.
// eslint-disable-next-line unused-imports/no-unused-vars -- type brand
export class Dispatchable<Payload = void> {
  name: string
  constructor(name: string) {
    this.name = name
  }
}

type Listener<Payload> = (payload: Payload) => void

export default class Dispatcher {
  private listeners = new Map<Dispatchable<unknown>, Set<Listener<unknown>>>()

  dispatch<Payload>(d: Dispatchable<Payload>, payload: Payload) {
    const set = this.listeners.get(d as Dispatchable<unknown>)
    if (!set) return
    for (const listener of [...set]) {
      ;(listener as Listener<Payload>)(payload)
    }
  }

  on<Payload>(d: Dispatchable<Payload>, cb: (payload: Payload) => void) {
    const key = d as Dispatchable<unknown>
    const set = this.listeners.get(key) ?? new Set()
    this.listeners.set(key, set)
    set.add(cb as Listener<unknown>)
    return () => {
      set.delete(cb as Listener<unknown>)
    }
  }
}
