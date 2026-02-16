'use client'

import React, { useState } from 'react'

import { insertMultipleTodos, clearTodo, addTodo } from './action/todos';


const ClientComponent = ({heading,subHeading}:{
    heading:string;
    subHeading:string;
  
}) => {


  
  return (
    <div>
       <div className='flex gap-4'>
        <button
        onClick={insertMultipleTodos}
          className="bg-indigo-500 text-white px-10 py-2 rounded-md cursor-pointer"
        >
          Load Todos
        </button>
           <button
           onClick={clearTodo}
          className="bg-indigo-500 text-white px-10 py-2 rounded-md cursor-pointer"
        >
          Clear
        </button>

        <button
           onClick={()=> addTodo({
       id: 1,
       todo: 'Hello world',
       userId: 23,
       completed: false
   })}
          className="bg-indigo-500 text-white px-10 py-2 rounded-md cursor-pointer"
        >
          Add
        </button>
    </div>
      
    </div>
  )
}

export default ClientComponent
