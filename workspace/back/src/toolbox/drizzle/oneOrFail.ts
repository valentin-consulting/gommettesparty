export default function oneOrFail<T>(result: T[]) {
  if (result.length === 0) {
    throw new Error('No result found')
  }
  if (result.length > 1) {
    throw new Error('Multiple results found')
  }
  return result[0] as T
}
