


'use server'

import { revalidateTag, unstable_cache } from "next/cache";
export interface ITodo{
  "id": number,
  "todo": string,
  "completed": boolean,
  "userId": number
}



export class Todos{
 
    private api = 'https://dummyjson.com/todos'
     private todos:Record<string,any>[]=  []


     fetchApi = async ():Promise<ITodo[]>=>{
        try {
            const req = await fetch(this.api);
            const res = await req.json();
            return res.todos;
        } catch (error) {
            throw error
        }
     }


     getTodos = unstable_cache( async () => {
        return this.todos;
    },
     ['todos-cache-key'],   // cache key (2nd argument)
    {
        tags: ['todo'],
        revalidate: 60,
    });

     insertMultipleTodos = async()=>{
       
        const getTodo = await this.fetchApi();

        this.todos.push(...getTodo)
        
        revalidateTag('todo','default');

        return this.getTodos();
        
     }

     addTodo = async(newTodo:ITodo)=>{
 
        this.todos.push(newTodo);

         revalidateTag('todo','default');

         return newTodo;
     }


}


export const insertAction = async()=>{
    'use server'
    const todos = new Todos();
    return await todos.insertMultipleTodos();
}
