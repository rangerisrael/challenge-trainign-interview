


import { ITodo, Todos } from './action/todo-class';
import { addTodo, clearTodo, getTodos, insertMultipleTodos } from './action/todos';
import ClientComponent from './component.client';



const ServerComponent = async() => {
const todos = await getTodos();


  return (
    <div>
    <div>
        <div>
            <ul className='bg-slate-100 border border-teal-200 w-60 h-auto'>
                {todos.map((list:ITodo,i)=>(
                 <li key={`${list.id}${i}`}>{list.todo}{list.userId}</li>    
                ))}
            </ul>
        </div>
    
    </div>
    <ClientComponent heading={'Hello world'} subHeading={'Good vibes'} />
    </div>
  )
}

export default ServerComponent
