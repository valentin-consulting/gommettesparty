type AnyComponents = Record<string, unknown>

type EmptyComponents = Record<never, unknown>

export default class Container<
  Components extends AnyComponents = EmptyComponents,
> {
  private providers: Record<string, () => Promise<unknown>> = {}
  private values: Record<string, unknown> = {}

  register<Name extends string, Type>(
    name: Name,
    type: () => Promise<Type>,
  ): Container<Components & { [key in Name]: Type }> {
    const container = new Container<Components & { [key in Name]: Type }>()
    container.providers = { ...this.providers, [name]: type }
    return container
  }

  async get<Name extends keyof Components & string>(
    name: Name,
  ): Promise<Components[Name]> {
    const component = this.values[name]
    if (component) return component as Components[Name]
    const provider = this.providers[name]
    if (!provider) throw new Error(`Component ${name} not found`)
    const instance = await provider()
    this.values[name] = instance
    return instance as Components[Name]
  }
}
