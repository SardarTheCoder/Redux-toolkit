import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, removeTodo,clearTodo,toggleTodo,editTodo } from './todoSlice';
import { FaTrash } from 'react-icons/fa'; 
import { fetchTodos } from './todoSlice';
// import { toggleTheme } from './themeSlice';


export default function ToDo() {
    const [input, setInput] = useState('');
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState('');

    // const mode = useSelector((state) => state.theme.mode);

    const dispatch = useDispatch();
    const { todos, status, error } = useSelector((state) => state.todo)
  
    const handleAdd = () => {
      if (input.trim()) {
        dispatch(addTodo(input));
        setInput('');
      }
    };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTodos());
    }
  }, [dispatch, status]);

  return (
    // <div className={mode === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}>
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Todo List</h1>
          <p className="text-gray-600">Organize your tasks efficiently</p>
        </div>
        

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 shadow-black">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
            />
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                ➕ Add Task
              </button>
              <button
                onClick={() => dispatch(clearTodo())}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                🗑️ Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4 shadow-black ">
          {todos.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center shadow-lg">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No tasks yet</h3>
              <p className="text-gray-500">Add your first task above to get started!</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-xl p-6 shadow-black shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Your Tasks</h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>
              <ul className="space-y-3 ">
                {todos.map((todo) => (
                  <li
                    key={todo.id}
                    className="flex items-center gap-4 bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition-all duration-200 group"
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => dispatch(toggleTodo(todo.id))}
                      className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                    />
                   {editId === todo.id ? (
  <>
    <input
      value={editText}
      onChange={(e) => setEditText(e.target.value)}
      className="flex-1 px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
    <button
      onClick={() => {
        dispatch(editTodo({ id: todo.id, newText: editText }));
        setEditId(null);
      }}
      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
    >
      Save
    </button>
    <button
      onClick={() => {
        setEditId(null);
        setEditText('');
      }}
      className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md"
    >
      Cancel
    </button>
  </>
) : (
  <>
    <span
      className={`flex-1 text-lg font-medium transition-all duration-200 ${
        todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
      }`}
    >
      {todo.title || todo.text}
    </span>
    <button
      onClick={() => {
        setEditId(todo.id);
        setEditText(todo.title);
      }}
      className="text-blue-500 hover:text-blue-700 px-3 py-1 rounded-md border border-blue-200 hover:bg-blue-50 transition"
    >
      Edit
    </button>
  </>
)}

                    
                    <button
                      onClick={() => dispatch(removeTodo(todo.id))}
                      className="text-red-400 hover:text-red-600 p-2 rounded-lg transition-all hover:bg-red-50 opacity-100"
                      title="Delete task"
                    >
                      <FaTrash size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
    // </div>
  );
}
