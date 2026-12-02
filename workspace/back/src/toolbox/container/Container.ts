type AnyComponents = Record<string, unknown>

type EmptyComponents = Record<never, unknown>

export default class Container<
  Components extends AnyComponents = EmptyComponents,
> {
  private providers: Record<string, () => Promise<unknown>> = {}

  register<Name extends string, Type>(
    name: Name,
    type: () => Promise<Type>,
  ): Container<Components & { [key in Name]: Type }> {
    const container = new Container<Components & { [key in Name]: Type }>()
    container.providers = { ...this.providers, [name]: type }
    return container
  }
}
