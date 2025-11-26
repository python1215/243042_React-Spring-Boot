import { useEffect, useState } from "react";
import { api } from "./Services/Api";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // Load data from API
  const loadTodos = async () => {
    try {
      const res = await api.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Run once on mount
  useEffect(() => {
    loadTodos();
  }, []);

  // Add new todo
  const addTodo = async (e) => {
    e.preventDefault(); // prevent page reload if using a form
    if (!title.trim()) return;

    try {
      await api.post("/todos", {
        title,
        completed: false,
      });
      setTitle("");
      await loadTodos(); // reload list
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle completed
  const toggleTodo = async (id, completed) => {
    try {
      await api.put(`/todos/${id}`, { completed: !completed });

      // Update state locally
      setTodos((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, completed: !completed } : t
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Todo List</h1>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="New Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <span
              style={{
                textDecoration: t.completed ? "line-through" : "none",
              }}
            >
              {t.title}
            </span>
            <button onClick={() => toggleTodo(t.id, t.completed)}>
              Toggle
            </button>
            <button onClick={() => deleteTodo(t.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
