
'use server'

import { revalidateTag, unstable_cache } from "next/cache";
import { faker } from '@faker-js/faker';


interface ITodo{
  "id": number,
  "todo": string,
  "completed": boolean,
  "userId": number
}

const todos:Record<string,any> = [];

  const fetchApi = async ():Promise<ITodo[]>=>{
        try {
            const req = await fetch('https://dummyjson.com/todos');
            const res = await req.json();
            return res.todos;
        } catch (error) {
            throw error
        }
  }


    const  getTodos = unstable_cache( async () => {
        return todos;
    },
     ['todos'],   // cache key (2nd argument)
    {
        tags: ['todo'],
        revalidate: 60,
    });


   const   insertMultipleTodos = async()=>{
         
          const getTodo = await fetchApi();
  
          todos.push(...getTodo.slice(0,10))
          
          revalidateTag('todo','default');
  
          return getTodos();
          
       }
  
 const addTodo = async(newTodo:ITodo)=>{

    const fakeData: ITodo = {
    id: faker.number.int(),          // random number
    todo: faker.lorem.sentence(),    // random text
    completed: faker.datatype.boolean(),
    userId: faker.number.int({ min: 1, max: 100 }),
    };
            
          todos.push(fakeData);
  
           revalidateTag('todo','default');
  
           return getTodos();
}

 const clearTodo = async () => {

    if(todos.length >= 1 ) todos.splice((todos.length - 1),1);


    revalidateTag("todo",'max'); // ✅ correct
};




export {
    getTodos,
    addTodo,
    insertMultipleTodos,
    clearTodo
}