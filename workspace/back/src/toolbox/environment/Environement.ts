import { parse } from 'envfile'
import { existsSync, readFileSync } from 'fs'
import ms, { type StringValue } from 'ms'
import { dirname, resolve } from 'path'
import { cwd } from 'process'
import {
  coerce,
  create,
  type Infer,
  integer,
  record,
  string,
} from 'superstruct'

const environmentVariablesSchema = record(string(), string())
type EnvironmentVariables = Infer<typeof environmentVariablesSchema>

export class Environment {
  private base: EnvironmentVariables = {}

  constructor() {}

  loadProcess(override: boolean = false) {
    const parsed = create(process.env, environmentVariablesSchema)
    this.setAll(parsed, override)
    if (parsed.ENVFILE) {
      const subpath = resolve(cwd(), parsed.ENVFILE)
      this.loadFile(subpath, override)
    }
  }

  loadFile(path: string, override: boolean = false) {
    const exists = existsSync(path)
    if (!exists) {
      console.log(`Environment file ${path} does not exist`)
      return
    }
    const content = readFileSync(path, 'utf8')
    const parsed = create(parse(content), environmentVariablesSchema)
    this.setAll(parsed, override)
    if (parsed.ENVFILE) {
      const subpath = resolve(dirname(path), parsed.ENVFILE)
      this.loadFile(subpath, override)
    }
  }

  private setAll(vars: EnvironmentVariables, override: boolean = false) {
    for (const [key, value] of Object.entries(vars)) {
      if (!(key in this.base)) this.base[key] = value
      else if (override) this.base[key] = value
    }
  }

  private get(key: string): string | null {
    return this.resolve(key, new Set())
  }

  private resolve(key: string, stack: ReadonlySet<string>): string | null {
    if (stack.has(key)) {
      throw new Error(
        `Circular environment variable reference: ${[...stack, key].join(' -> ')}`,
      )
    }
    const value = this.base[key]
    if (value === undefined) return null
    const next = new Set(stack).add(key)
    return value.replace(
      /\$\{([A-Za-z_][A-Za-z0-9_]*)\}/g,
      (_match, name: string) => {
        const resolved = this.resolve(name, next)
        if (resolved === null) {
          throw new Error(`Environment variable ${name} is required`)
        }
        return resolved
      },
    )
  }

  findString(key: string): string {
    const value = this.get(key)
    return create(value, string())
  }

  searchString(key: string): string | null {
    const value = this.get(key)
    if (value === null) return null
    return create(value, string())
  }

  findNumber(key: string): number {
    const value = this.get(key)
    return create(value, numberCoercer)
  }

  findDuration(key: string): number {
    const value = this.find(key)
    if (isIntegerString(value)) return parseInt(value)
    else return ms(value as StringValue)
  }

  findBoolean(key: string): boolean {
    const value = this.find(key)
    return value === 'true' || value === '1'
  }

  private find(key: string): string {
    const value = this.get(key)
    if (!value) {
      throw new Error(`Environment variable ${key} is required`)
    }
    return value
  }
}

function isIntegerString(value: string): boolean {
  return /^[0-9]+$/.test(value)
}

const numberCoercer = coerce(integer(), string(), (value) => {
  const parsed = parseFloat(value)
  if (isNaN(parsed)) throw new Error(`Invalid number: ${value}`)
  return parsed
})
