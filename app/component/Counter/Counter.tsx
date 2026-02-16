'use client';

import React, { useCallback, useState } from 'react'

const Counter = () => {

const [counter,setCounter] = useState<number>(0);



const handlerCounter = useCallback((type: 'increment' | 'decrement')=>{
    if(type === 'increment'){
       setCounter((prev) => prev > -1 ? prev + 1 : prev)
    }
   if(type === 'decrement'){
     setCounter((prev) => prev > 0 ? prev - 1 : prev)
    }


},[setCounter]);


  return (
    <div className='max-w-md mx-auto h-screen flex flex-col justify-center items-center'>
        
         <code className='my-1 font-bold'>useState hooks</code>

        <div className='border border-slate-100 bg-slate-100 w-full h-80 flex flex-col gap-10 justify-center items-center'>
              {/* display */}
              <p className='font-medium'><span className='font-semibold'>Counter:</span> <span className='font-bold text-xl'>{counter}</span> </p>

              <div className='flex gap-3'>

            
            
                 {/* decrement */}

                <button onClick={()=> handlerCounter('decrement')} className='bg-red-400 text-white rounded-md px-10 py-2 cursor-pointer'>Decrement</button>

                      {/* incrementent */}
                <button onClick={()=> handlerCounter('increment')} className='bg-indigo-500 text-white rounded-md px-10 py-2 cursor-pointer'>Increment</button>
               
              </div>
              <div>
                 <button onClick={()=> setCounter(1)} className='bg-indigo-500 text-white rounded-md px-10 py-2 cursor-pointer'>Clear</button>
              </div>
              

        </div>

    </div>
  )
}

export default Counter
