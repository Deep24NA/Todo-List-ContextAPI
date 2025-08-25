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
    <form className="flex shadow-lg rounded-lg overflow-hidden" onSubmit={add}>
      <input
        type="text"
        placeholder="✍️ Write your task..."
        className="w-full px-4 py-2 outline-none bg-white/20 text-white placeholder-gray-300"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type="submit"
        className="px-5 py-2 bg-green-600 hover:bg-green-700 transition font-semibold text-white"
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

