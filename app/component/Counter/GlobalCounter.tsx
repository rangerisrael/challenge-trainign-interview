'use client';


import {  CounterContext, useCounter } from '@/app/common/provider/counter.provider'
import { useContext } from 'react';
import ReusableCounter from './ReusableCounter';

const GlobalCounter = () => {
  const {value,handleCounter} = useCounter();

  return ( 
     <ReusableCounter title='Context Provider' count={Number(value)} handlerCounter={(value)=> handleCounter(value)}  />
  )
}

export default GlobalCounter
