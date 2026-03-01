import { createContext, useContext } from "react";
import React from "react";

export const Todo_Context = createContext({
  Todos: [
    {
      id: 1,
      todo: "",
      completed: false
    }
  ],
  addTodo: () => {},
  updateTodo: () => {},
  deleteTodo: () => {},
  toggleComplete: () => {}
});
export const usetodo=()=>{
    return useContext(Todo_Context);
}
export const Todo_provider=Todo_Context.Provider;