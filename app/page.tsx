import React from 'react'
import { Counter } from './component/Counter'
import { CounterProvider } from './common/provider/counter.provider'
import GlobalCounter from './component/Counter/GlobalCounter'

const Page = () => {
  return (
    <div>
      <CounterProvider>
          <GlobalCounter/>
      </CounterProvider>
    </div>
  )
}

export default Page
