// Without extra, sync
export default function createAdapter<From, To>(
  fn: (from: Array<From>) => Array<To>,
): { all: (from: Array<From>) => Array<To>; one: (from: From) => To }
// Without extra, async
export default function createAdapter<From, To>(
  fn: (from: Array<From>) => Promise<Array<To>>,
): {
  all: (from: Array<From>) => Promise<Array<To>>
  one: (from: From) => Promise<To>
}
// With extra, sync
export default function createAdapter<From, To, Extra>(
  fn: (from: Array<From>, extra: Extra) => Array<To>,
): {
  all: (from: Array<From>, extra: Extra) => Array<To>
  one: (from: From, extra: Extra) => To
}
// With extra, async
export default function createAdapter<From, To, Extra>(
  fn: (from: Array<From>, extra: Extra) => Promise<Array<To>>,
): {
  all: (from: Array<From>, extra: Extra) => Promise<Array<To>>
  one: (from: From, extra: Extra) => Promise<To>
}
export default function createAdapter<From, To, Extra>(
  fn: (from: Array<From>, extra: Extra) => Array<To> | Promise<Array<To>>,
) {
  const all = (froms: Array<From>, extra: Extra) => {
    const tos = fn(froms, extra)
    if (tos instanceof Promise) {
      return tos.then((tos) => {
        if (froms.length !== tos.length)
          throw new Error('Count mismatch during all()')
        return tos
      })
    } else {
      if (froms.length !== tos.length)
        throw new Error('Count mismatch during all()')
      return tos
    }
  }
  const one = (from: From, extra: Extra) => {
    const tos = fn([from], extra)
    if (tos instanceof Promise) {
      return tos.then((tos) => {
        if (tos.length <= 0) throw new Error('Fail to adapt one()')
        return tos[0]
      })
    } else {
      if (tos.length <= 0) throw new Error('Fail to adapt one()')
      return tos[0]
    }
  }
  return { all, one }
}
