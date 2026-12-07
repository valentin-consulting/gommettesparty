export default function pickFromString<T>(value: string, values: Array<T>): T {
  let hash = 2166136261
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  const index = (hash >>> 0) % values.length
  return values[index]
}
