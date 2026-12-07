export function useMergedNames(names: string[]) {
  if (names.length === 0) {
    return null
  } else if (names.length === 1) {
    return names[0]
  } else if (names.length === 2) {
    return `${names[0]} et ${names[1]}`
  } else if (names.length > 2) {
    const last = names[names.length - 1]
    const firsts = names.slice(0, names.length - 1)
    return `${firsts.join(', ')} et ${last}`
  }
}
