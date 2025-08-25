// ChatGpt UI
import React, { useState } from "react"
import { useTodo } from "../context"

function TodoItem({ todo }) {
  const { updateTodo, deleteTodo, toggleComplete } = useTodo()
  const [isEditable, setIsEditable] = useState(false)
  const [todoMsg, setTodoMsg] = useState(todo.todo)

  const edit = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg })
    setIsEditable(false)
  }

  const check = () => {
    toggleComplete(todo.id)
  }

  return (
    <div
      className={`flex items-center justify-between px-4 py-2 rounded-lg shadow-md border border-white/20 backdrop-blur-sm
        ${todo.complete ? "bg-green-500/30" : "bg-white/20"} transition`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        className="cursor-pointer w-5 h-5 accent-green-500"
        checked={todo.complete}
        onChange={check}
      />

      {/* Editable Text */}
      <input
        type="text"
        className={`flex-1 mx-3 bg-transparent outline-none text-lg ${
          todo.complete ? "line-through text-gray-400" : "text-white"
        } ${isEditable ? "border-b border-white/40" : ""}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isEditable}
      />

      {/* Edit / Save Button */}
      <button
        className="mx-1 px-2 py-1 rounded-md text-sm bg-blue-500 hover:bg-blue-600 transition disabled:opacity-50"
        onClick={() => {
          if (todo.complete) return
          if (isEditable) {
            edit()
          } else {
            setIsEditable((prev) => !prev)
          }
        }}
        disabled={todo.complete}
      >
        {isEditable ? "Save" : "Edit"}
      </button>

      {/* Delete Button */}
      <button
        className="px-2 py-1 rounded-md text-sm bg-red-500 hover:bg-red-600 transition"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </div>
  )
}

export default TodoItem


// import React from "react";
// import { useTodo } from "../context";
// import { useState } from "react";

// function TodoItem({ todo }) {
//     const {updateTodo , deleteTodo , toggleComplete} = useTodo();
//     const [isEditable, setIsEditable] = useState(false)
//     const [todoMsg, setTodoMsg] = useState(todo.todo)

//     const edit = () =>{
//         updateTodo(todo.id, {...todo , todo:todoMsg})
//         setIsEditable(false)
//     }

//     const check = () => {
//         toggleComplete(todo.id)
//     }
//     return (
//         <div
//             className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${todo.complete ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
//                 }`}
//         >
//             <input
//                 type="checkbox"
//                 className="cursor-pointer"
//                 checked={todo.complete}
//                 onChange={check}
//             />
//             <input
//                 type="text"
//                 className={`border outline-none w-full bg-transparent rounded-lg ${isEditable ? "border-black/10 px-2" : "border-transparent"
//                     } ${todo.complete ? "line-through" : ""}`}
//                 value={todoMsg}
//                 onChange={(e) => setTodoMsg(e.target.value)}
//                 readOnly={!isEditable}
//             />
//             {/* Edit, Save Button */}
//             <button
//                 className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
//                 onClick={() => {
//                     if (todo.complete) return;

//                     if (isEditable) {
//                         edit();
//                     } else setIsEditable((prev) => !prev);
//                 }}
//                 disabled={todo.complete}
//             >
//                 {isEditable ? "📁" : "✏️"}
//             </button>
//             {/* Delete Todo Button */}
//             <button
//                 className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
//                 onClick={() => deleteTodo(todo.id)}
//             >
//                 ❌
//             </button>
//         </div>
//     );
// }

// export default TodoItem;
