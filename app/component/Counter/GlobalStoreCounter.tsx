'use client'

import { useCounterStore } from "@/app/store/counter.store";
import React from "react";
import ReusableCounter from "./ReusableCounter";

const GlobalStoreCounter = () => {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const clear = useCounterStore((state) => state.reset);

  return (
    <ReusableCounter title="State management (zustand)" count={Number(count)} handlerCounter={(value) => {
        if(typeof value === 'string')
            return (value.includes('increment') ? increment() : decrement())
        if(typeof value === 'number') return clear();
    }}  />
  );
};

export default GlobalStoreCounter;
