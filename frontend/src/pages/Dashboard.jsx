import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const res = await api.get("/boards");
      setBoards(res.data);
    } catch (err) {
      console.error("Fetch boards error", err);
    }
  };

  const createBoard = async () => {
    if (!title.trim()) return;

    try {
      setLoading(true);
      await api.post("/boards", { title });
      setTitle("");
      await fetchBoards();
    } catch (err) {
      console.error("Create board error", err);
      alert("Failed to create board");
    } finally {
      setLoading(false);
    }
  };

  const deleteBoard = async (id) => {
    if (!window.confirm("Delete this board?")) return;

    try {
      await api.delete(`/boards/${id}`);
      setBoards((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.error("Delete error", err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="page">
      <div className="container">
        <button
          style={{ float: "right", width: "auto" }}
          onClick={logout}
        >
          Logout
        </button>

        <h1>My Boards</h1>

        <div className="input-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Board title"
            onKeyDown={(e) => e.key === "Enter" && createBoard()}
          />
          <button onClick={createBoard} disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </button>
        </div>

        {boards.length === 0 && (
          <p className="empty">No boards yet</p>
        )}

        <ul className="list">
          {boards.map((b) => (
            <li key={b._id}>
              <span onClick={() => navigate(`/boards/${b._id}`)}>
                {b.title}
              </span>
              <button onClick={() => deleteBoard(b._id)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
