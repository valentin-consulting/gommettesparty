import { create, string } from 'superstruct'

const vars = {
  apiUrl: create(import.meta.env.VITE_API_URL, string()),
}

export function getEnvironmentVariable(name: keyof typeof vars) {
  return vars[name]
}
