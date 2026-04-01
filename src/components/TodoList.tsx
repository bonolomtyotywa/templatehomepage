import React, { useState, useEffect } from 'react';

interface Todo {
  id: number;
  user: string;
  task: string;
  completed: boolean;
}

interface TodoListProps {
  currentUser: { username: string; role: string };
}

const TodoList: React.FC<TodoListProps> = ({ currentUser }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTask, setNewTask] = useState('');
  const [filterUser, setFilterUser] = useState(currentUser.username);

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem('todos') || '[]');
    setTodos(storedTodos);
  }, []);

  const saveTodos = (updatedTodos: Todo[]) => {
    setTodos(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  };

  const addTodo = () => {
    if (!newTask.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      user: currentUser.username,
      task: newTask,
      completed: false,
    };
    const updatedTodos = [...todos, newTodo];
    saveTodos(updatedTodos);
    setNewTask('');
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos(updatedTodos);
  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    saveTodos(updatedTodos);
  };

  const filteredTodos = currentUser.role === 'admin'
    ? todos.filter(todo => filterUser === 'all' || todo.user === filterUser)
    : todos.filter(todo => todo.user === currentUser.username);

  const uniqueUsers = Array.from(new Set(todos.map(todo => todo.user)));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-bold text-black mb-4">Todo List</h2>

      {currentUser.role === 'admin' && (
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Filter by User:
          </label>
          <select
            value={filterUser}
            onChange={(e) => setFilterUser(e.target.value)}
            className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          >
            <option value="all">All Users</option>
            {uniqueUsers.map(user => (
              <option key={user} value={user}>{user}</option>
            ))}
          </select>
        </div>
      )}

      <div className="mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button
          onClick={addTodo}
          className="bg-amber-500 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded mt-2"
        >
          Add Task
        </button>
      </div>

      <ul className="space-y-2">
        {filteredTodos.map(todo => (
          <li key={todo.id} className="flex items-center justify-between bg-gray-50 p-3 rounded">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="mr-3"
              />
              <span className={todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}>
                {todo.task}
              </span>
              {currentUser.role === 'admin' && (
                <span className="ml-2 text-sm text-gray-500">({todo.user})</span>
              )}
            </div>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-sm"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="text-gray-500 text-center mt-4">No tasks yet. Add one above!</p>
      )}
    </div>
  );
};

export default TodoList;