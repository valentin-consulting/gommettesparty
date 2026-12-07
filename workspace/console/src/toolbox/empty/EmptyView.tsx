import { Fragment, type ReactNode } from 'react'
import { WithSpace } from '../space/WithSpace'
import Spacer from '../space/Spacer'
import Centered from '../align/Centered'
import T from '@gommettesparty/toolbox/text/T.js'

type EmptyViewProps = {
  message: string
  callToAction?: ReactNode
}

export default function EmptyView(props: EmptyViewProps) {
  const { message, callToAction } = props
  return (
    <WithSpace all={8}>
      <Centered>
        <T size="medium" align="center">
          {message}
        </T>
        {callToAction ? (
          <Fragment>
            <Spacer scale={3} />
            <Centered>{callToAction}</Centered>
          </Fragment>
        ) : null}
      </Centered>
    </WithSpace>
  )
}
