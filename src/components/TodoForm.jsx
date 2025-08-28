import React from 'react';
import TodoContext from '../context/TodoContext';

function TodoForm() {

  return (
    <form onSubmit={() => { }} className="mb-6 flex items-center bg-white shadow-md rounded-lg p-4">
      <input
        type="text"
        placeholder="Add a new todo"
        className="border rounded-lg p-2 flex-grow outline-none focus:border-blue-500"
      />
      <button type="submit" className="bg-blue-500 text-white rounded-lg p-2 ml-2 hover:bg-blue-600 transition duration-150">
        Add Todo
      </button>
    </form>
  
  
  );
}

export default TodoForm;
