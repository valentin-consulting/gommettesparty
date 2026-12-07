type AnyComponents = Record<string, unknown>

type EmptyComponents = Record<never, unknown>

type Merge<Components> = Components extends infer Merged
  ? { [Key in keyof Merged]: Merged[Key] }
  : never

export default class Container<
  Components extends AnyComponents = EmptyComponents,
> {
  private providers: Record<string, (c: Container) => Promise<unknown>> = {}
  private values: Record<string, unknown> = {}

  needs<Name extends string, Type>(): Container<
    Merge<Components & { [key in Name]: Type }>
  > {
    const container = new Container<
      Merge<Components & { [key in Name]: Type }>
    >()
    return container
  }

  add<NewComponents extends AnyComponents>(c: Container<NewComponents>) {
    const container = new Container<Merge<Components & NewComponents>>()
    container.providers = { ...this.providers, ...c.providers }
    container.values = { ...this.values, ...c.values }
    return container
  }

  register<Name extends string, Type>(
    name: Name,
    type: (c: this) => Promise<Type>,
  ): Container<Merge<Components & { [key in Name]: Type }>> {
    const container = new Container<
      Merge<Components & { [key in Name]: Type }>
    >()
    container.providers = {
      ...this.providers,
      [name]: (c: Container) => type(c as this),
    }
    return container
  }

  async get<Name extends keyof Components & string>(
    name: Name,
  ): Promise<Components[Name]> {
    const component = this.values[name]
    if (component) return component as Components[Name]
    const provider = this.providers[name]
    if (!provider) throw new Error(`Component ${name} not found`)
    const instance = await provider(this)
    this.values[name] = instance
    return instance as Components[Name]
  }
}
