// src/store/useCounterStore.ts

import { create } from "zustand";
import { persist } from "zustand/middleware";

type CounterState = {
  count: number;
  increment: () => void;
  decrement:()=>void;
  reset: () => void;
};

export const useCounterStore = create<CounterState>()(
  persist(
    (set) => ({
      count: 0,
      increment: () =>
        set((state) => ({ count: state.count >= 0 ? state.count + 1 : state.count })),

      decrement: () =>
        set((state) => ({ count: state.count > 0 ? state.count - 1 :state.count})),

      reset: () => set({ count: 0 }),
    }),
    {
      name: "counter-key", 
    }
  )
);
