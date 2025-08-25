// chatgpt UI
import React, { useState } from 'react'
import { useTodo } from '../context'

function TodoForm() {
  const [todo, setTodo] = useState("")
  const { addTodo, todos } = useTodo()

  const add = (e) => {
    e.preventDefault()
    if (!todo.trim()) return

    addTodo({ todo, complete: false })
    setTodo("")
  }

  return (
    <form  
  className="flex w-full max-w-md mx-auto px-2 sm:px-4" 
  onSubmit={add}
>
  <input
    type="text"
    placeholder="✍️ Write your task..."
    className="flex-1 border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-2 text-sm sm:text-base"
    value={todo}
    onChange={(e) => setTodo(e.target.value)}
  />
  <button 
    type="submit" 
    className="rounded-r-lg px-3 sm:px-5 py-2 bg-green-600 hover:bg-green-700 text-white shrink-0 text-sm sm:text-base"
  >
    Add
  </button>
</form>

  )
}

export default TodoForm



// import React, { useState } from 'react'
// import { useTodo } from '../context';

// function TodoForm() {
//     const [todo , setTodo] = useState("");

//     const {addTodo, todos} = useTodo()

//     const add = (e) =>{
//         e.preventDefault();
        
//         if(!todo.trim()) return;

//         addTodo({todo , complete:false})

//         setTodo("")
//     }

//     console.log(todos)
//     return (
//         <form  className="flex" onSubmit={add}>
//             <input
//                 type="text"
//                 placeholder="Write Todo..."
//                 className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
//                 value={todo}
//                 onChange={(e) => setTodo(e.target.value)}
//             />
//             <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0">
//                 Add
//             </button>
//         </form>
//     );
// }

// export default TodoForm;

