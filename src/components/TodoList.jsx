import React from 'react';
import TodoItem from './TodoItem';

function TodoList() {
  const filteredTodos = [];
  return (
    <ul className="list-none p-0 bg-white shadow-lg rounded-lg">
    {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;
