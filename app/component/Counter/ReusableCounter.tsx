import React from 'react'


type ICounterProps = {
    count:number;
    handlerCounter:(type:string | number)=> void;
    title:string;
}


const ReusableCounter:React.FC<ICounterProps> = ({
    count,handlerCounter,title
}) => ( <div className="max-w-md mx-auto h-screen flex flex-col justify-center items-center">
      <div className="border border-slate-100 bg-slate-100 w-full h-80 flex flex-col gap-10 justify-center items-center">
         <code className='my-1 font-bold'>{title}</code>
        <p className="font-medium">
          <span className="font-semibold">Counter:</span>{" "}
          <span className="font-bold text-xl">{count}</span>
        </p>

        <div className="flex gap-3">
          <button
            onClick={()=> handlerCounter('decrement')}
            className="bg-red-400 text-white rounded-md px-10 py-2"
          >
            Decrement
          </button>

          <button
            onClick={()=> handlerCounter('increment')}
            className="bg-indigo-500 text-white rounded-md px-10 py-2"
          >
            Increment
          </button>
        </div>

        <div>
          <button
            onClick={()=> handlerCounter(0)}
            className="bg-gray-500 text-white rounded-md px-10 py-2"
          >
            Clear
          </button>
        </div>

      </div>
    </div>
    );

export default ReusableCounter
