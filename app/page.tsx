import React from 'react'
import { CounterProvider } from './common/provider/counter.provider'
import GlobalStoreCounter from './component/Counter/GlobalStoreCounter'
import { Counter } from './component/Counter'
import GlobalCounter from './component/Counter/GlobalCounter'
// import ClientComponent from './component/Counter/Comparison/component.client'
// import ServerComponent from './component/Counter/Comparison/component.server'

const Page = () => {
  return (
    <div>
        <Counter/>
      <CounterProvider>
         <GlobalCounter/>
      </CounterProvider>
       <GlobalStoreCounter/>
  {/* <ClientComponent/> */}
  {/* <ServerComponent/> */}
    </div>
  )
}

export default Page
