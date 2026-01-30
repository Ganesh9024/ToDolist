import api from "../services/api";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function BoardDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await api.get(`/todos/${id}`);
    setTodos(res.data);
  };

  const createTodo = async () => {
    if (!title.trim()) return;
    await api.post(`/todos/${id}`, { title });
    setTitle("");
    fetchTodos();
  };

  const toggleTodo = async (todoId) => {
    await api.patch(`/todos/${todoId}`);
    fetchTodos();
  };

  const deleteTodo = async (todoId) => {
    await api.delete(`/todos/${todoId}`);
    fetchTodos();
  };

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>← Back</button>

      <h2>Todos</h2>

      <div className="input-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
        />
        <button onClick={createTodo}>Add</button>
      </div>

      {todos.length === 0 && (
        <p className="empty">No todos yet</p>
      )}

      <ul className="list">
        {todos.map((t) => (
          <li key={t._id}>
            <span
              onClick={() => toggleTodo(t._id)}
              style={{
                textDecoration: t.completed ? "line-through" : "none",
              }}
            >
              {t.title}
            </span>
            <button onClick={() => deleteTodo(t._id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
