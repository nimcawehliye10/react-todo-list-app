import React, { useContext, useCallback } from 'react';
import TodoContext from '../context/TodoContext';

function TodoFilter() {
  return (
    <div className="flex justify-center space-x-4 p-4 bg-gray-50 shadow-md rounded-lg">
      <button
        onClick={() => {
          // TODO: Implement Filter
        
        }}
        className={`px-4 py-2 rounded-lg font-semibold transition duration-150 ${
          true ? 'bg-blue-500 text-white' : 'bg-white text-blue-500 hover:bg-blue-100'
        }`}
      >
        All
      </button>
      <button
        onClick={() => {
          // TODO: implement filter
        }}
        className={`px-4 py-2 rounded-lg font-semibold transition duration-150 ${
          false ? 'bg-blue-500 text-white' : 'bg-white text-blue-500 hover:bg-blue-100'
        }`}
      >
        Active
      </button>
      <button
        onClick={() => {
          // TODO: implement filter
        }}
        className={`px-4 py-2 rounded-lg font-semibold transition duration-150 ${
          false ? 'bg-blue-500 text-white' : 'bg-white text-blue-500 hover:bg-blue-100'
        }`}
      >
        Completed
      </button>
    </div>
  );
}

export default TodoFilter;
