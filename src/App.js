import { useState } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Bla nlaaaa bgaoe jasdpop[wejmcp[wjnp;dwd[",
      completed: false,
      time: new Date().toLocaleTimeString(),
    },
  ]);

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false,
        time: new Date().toLocaleTimeString(),
      },
    ]);

    setText("");
  };

  const completeTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="container">
      <div className="input-row">
        <input
          type="text"
          placeholder="Type Here"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="add-btn" onClick={addTodo}>
          +
        </button>
      </div>

      <div className="todo-list">
        {todos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <div>
              <div className={`todo-text ${todo.completed ? "completed" : ""}`}>
                {todo.text}
              </div>

              <p className="todo-time">{todo.time}</p>
            </div>

            <button className="done-btn" onClick={() => completeTodo(todo.id)}>
              ✓
            </button>

            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
              ✗
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
