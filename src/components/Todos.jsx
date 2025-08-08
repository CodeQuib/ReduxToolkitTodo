import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, toggleTodo, editTodo } from "../features/todoSlice";

function Todos() {
  const todos = useSelector((state) => state.todo);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const handleEditSubmit = (id) => {
    if (editText.trim()) {
      dispatch(editTodo({ id, text: editText }));
    }
    setEditId(null);
    setEditText("");
  };

  return (
    <ul className="bg-gray-800 p-4 rounded-lg">
      {todos.map((todo) => (
        <li key={todo.id} className="flex items-center gap-2 mb-2">
          <input
            type="checkbox"
            checked={todo.isCompleted}
            onChange={() => dispatch(toggleTodo(todo.id))}
          />
          {editId === todo.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="border px-2 py-1"
              />
              <button
                onClick={() => handleEditSubmit(todo.id)}
                className="bg-blue-500 text-white px-2 py-1 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setEditId(null)}
                className="bg-gray-300 px-2 py-1 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <span
                className={`flex-1 ${
                  todo.isCompleted ? "line-through" : ""
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => handleEdit(todo)}
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => dispatch(removeTodo(todo.id))}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default Todos;