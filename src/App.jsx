// Chatgpt UI

import { TodoProvider } from './context'
import './App.css'
import { useState, useEffect } from 'react'
import { TodoForm, TodoItem } from './components'

function App() {
  const [todos, setTodo] = useState([])

  const addTodo = (todo) => {
    setTodo((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  const updateTodo = (id, todo) => {
    setTodo((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id ? { ...prevTodo, ...todo } : prevTodo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodo((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodo((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, complete: !prevTodo.complete }
          : prevTodo
      )
    )
  }

  // Load from localStorage
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos'))
    if (savedTodos && savedTodos.length > 0) {
      setTodo(savedTodos)
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="bg-gradient-to-r from-[#141E30] to-[#243B55] min-h-screen py-10 px-4">
        <div className="w-full max-w-2xl mx-auto shadow-xl rounded-2xl px-6 py-8 bg-white/10 backdrop-blur-lg text-white border border-white/20">
          <h1 className="text-3xl font-extrabold text-center mb-8 tracking-wide">
            ✨ Manage Your Todos
          </h1>

          {/* Form */}
          <div className="mb-6">
            <TodoForm />
          </div>

          {/* Todos List */}
          <div className="flex flex-col gap-3">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))
            ) : (
              <p className="text-center text-gray-300 italic">
                No todos yet. Add one above 👆
              </p>
            )}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App


// import { TodoProvider } from './context'
// import './App.css'
// import { useState , useEffect } from 'react'
// import { TodoForm , TodoItem } from './components';

// function App() {
//   const [todos , setTodo] = useState([]);

//   const addTodo = (todo) =>{
//     setTodo((prev) => [{id:Date.now() , ...todo} , ...prev])
//   }

//   const updateTodo = (id , todo) =>{
//     setTodo((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo )))
//   }

//   const deleteTodo = (id) =>{
//     setTodo((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
//   }

//   const toggleComplete = (id) =>{
//     setTodo((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo , complete: !prevTodo.complete} : prevTodo ) )
//   }

//   // work on local storage 

//   // get Items
//   useEffect(() => {
//     const todos = JSON.parse(localStorage.getItem("todos"));
//     if(todos && todos.length > 0){
//       setTodo(todos)
//     }
//   }, [])

//   // set Items
//   useEffect(() => {
//     localStorage.setItem("todos" , JSON.stringify(todos))
//   } , [todos])

  

//   return (
//     <TodoProvider value={{todos , addTodo , updateTodo , deleteTodo , toggleComplete}}>
//       <div className="bg-[#172842] min-h-screen py-8">
//         <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
//           <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
//           <div className="mb-4">
//             {/* Todo form goes here */}
//             <TodoForm/>
//           </div>
//           <div className="flex flex-wrap gap-y-3">
//             {/*Loop and Add TodoItem here */}
//             {todos.map((todo) => (
//               <div key={todo.id}>
//                 <TodoItem todo={todo}/>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </TodoProvider>
//   )
// }

// export default App
