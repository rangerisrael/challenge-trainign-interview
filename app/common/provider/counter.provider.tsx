'use client'

import React, { useContext } from "react"


type ICounter = {
    value:number;
    handleCounter:(type:string | number | null) => void;
}

// create context
export const CounterContext = React.createContext<ICounter>({
    value: 0,
    handleCounter: ()=> null
});


// creat provider


export const CounterProvider = ({children}:{children:React.ReactNode}) => {

    const [state,setState] = React.useState<number>(0)


    const handleCounter = (type:string | number | null)=>{
            if(type === 'increment' && state >= 0) return setState(state + 1); 
            if(type === 'decrement' && state > 0) return setState(state - 1); 
            setState(0);
    }

  return (
    <CounterContext.Provider value={{value:state,handleCounter}}>
         {children}
    </CounterContext.Provider>
  )
}


// consumer


export const useCounter = ()=>{
  const context = useContext(CounterContext);

  (!context) && 'Counter Context provider not found'

  return {...context}
}




