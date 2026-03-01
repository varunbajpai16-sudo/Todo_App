import { useEffect, useState } from 'react'
import './App.css'
import { Todo_provider } from './Context/Todo_Context'
import TodoForm from './Components/TodoForm';
import TodoItem from './Components/TodoItem';
function App() {
       const [Todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [
      { id: Date.now(), ...todo },
      ...prev
    ]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevtodo) => (prevtodo.id === id ? {...prevtodo,...todo} : prevtodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("Todos"));
    if (stored?.length) setTodos(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("Todos", JSON.stringify(Todos));
  }, [Todos]);

  return (
  <Todo_provider value={{Todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
      <div className=" bg-gradient-to-r from-slate-900 to-slate-700 min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                      <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                         {Todos.map((todo) => (
                          <div key={todo.id}
                          className='w-full'
                          >
                            <TodoItem todo={todo} />
                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </Todo_provider>
  )
}

export default App
