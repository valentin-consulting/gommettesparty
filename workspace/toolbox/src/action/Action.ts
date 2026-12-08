import { isString } from 'lodash-es'
import { navigate } from '@gommettesparty/toolbox/routing/utilities/location.js'

export const SubmitAction = Symbol('SubmitAction')

export class StatefullUrl<S> {
  public readonly url: string
  public readonly state: S
  constructor(url: string, state: S) {
    this.url = url
    this.state = state
  }
}

export type ActionInput =
  | (() => unknown)
  | string
  | StatefullUrl<any>
  | typeof SubmitAction
  | null
  | undefined

export class ActionClass {
  private input: ActionInput
  private isDisabled: boolean = false
  constructor(input: ActionInput) {
    this.input = input
  }
  disabled(isDisabled: boolean) {
    this.isDisabled = isDisabled
    return this
  }

  getTagAndProps() {
    const input = this.input
    if (input === null || input === undefined) {
      return { tag: 'div' as const, props: {} }
    } else if (typeof input === 'function') {
      const tag = 'button' as const
      const props = {
        type: 'button' as const,
        onClick: input,
        disabled: this.isDisabled,
      }
      return { tag, props }
    } else if (input instanceof StatefullUrl) {
      const tag = 'a' as const
      const props = {
        href: this.isDisabled ? undefined : input.url,
        onClick: (e: OnClickEvent) => {
          e.preventDefault()
          if (!this.isDisabled) {
            navigate(input.url, { state: input.state })
          }
        },
      }
      return { tag, props }
    } else if (input === SubmitAction) {
      const tag = 'button' as const
      const props = {
        type: 'submit' as const,
        disabled: this.isDisabled,
      }
      return { tag, props }
    } else if (isString(input)) {
      const tag = 'a' as const
      const props = {
        href: this.isDisabled ? undefined : input,
        onClick: (e: OnClickEvent) => {
          e.preventDefault()
          if (!this.isDisabled) navigate(input)
        },
      }
      return { tag, props }
    } else {
      throw new Error('Invalid action input')
    }
  }

  static create(input: Action) {
    if (input instanceof ActionClass) {
      return input
    }
    return new ActionClass(input)
  }
}

type OnClickEvent =
  React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>

export type Action = ActionClass | ActionInput
