import React from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";


function App() {
  return (
    <div className="max-w-lg mx-auto mt-8">
      <h1 className="text-2xl font-bold text-center mb-4">Todo List</h1>
      <TodoForm />
      <TodoFilter />
      <TodoList />
      
    
    </div>
  );
}

export default App;
