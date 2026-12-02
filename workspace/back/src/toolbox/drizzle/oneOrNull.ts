export default function oneOrNull<T>(result: T[]) {
  if (result.length === 0) {
    return null
  }
  if (result.length > 1) {
    throw new Error('Multiple results found for oneOrNull')
  }
  return result[0] as T
}
