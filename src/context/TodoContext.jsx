import React from 'react'
import { useContext, useReducer, useRef } from "react"

 // implement TodoContext
function TodoContext() {
const initialState = {
    todos: [],
    filter: 'all' // 'all', 'completed', ''
  };

const [state, dispatch] = useContext()

const reducer = (state, action) => {
    switch (action) {
        case "ADD":
            return {
                ...state,
                todos: [...state.todos, { id: Date.now(), text: action.payload, completed: false }]
              };
              case 'REMOVE_TODO':
                        return {
                           
                            todos: state.todos.filter(todo => todo.id !== action.payload)
                        };
              case 'TOGGLE_TODO':
                return {
                 
                  todos: state.todos.map(todo =>
                    todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
                  )
                };
              case 'SET_FILTER':
                return {
                
                  filter: action.payload
                };
              default:
                return state;
            }
          };
          TodoProvider = ({ children }) => {
            const [state, dispatch] = useReducer(reducer, initialState);

          

  return (
    <div>
    <TodoContext.Provider value={{ state, dispatch }}>
    {children}
  </TodoContext.Provider>
  </div>
  )
}
}

export default TodoContext;