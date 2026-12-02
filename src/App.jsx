import { useEffect, useState } from "react";

async function api(path = "", options = {}) {
  const res = await fetch("/api/todos" + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok && res.status !== 204) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setTodos(await api());
      setError("");
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api("", { method: "POST", body: JSON.stringify({ title }) });
    setTitle("");
    load();
  };

  const toggle = async (t) => {
    await api("/" + t.id, { method: "PATCH", body: JSON.stringify({ done: !t.done }) });
    load();
  };

  const remove = async (t) => {
    await api("/" + t.id, { method: "DELETE" });
    load();
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 480, margin: "40px auto", padding: "0 16px" }}>
      <h1>Todo list</h1>

      <form onSubmit={add} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          style={{ flex: 1, padding: 8 }}
        />
        <button>Add</button>
      </form>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((t) => (
          <li key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px solid #ddd" }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t)} />
            <span style={{ flex: 1, textDecoration: t.done ? "line-through" : "none", color: t.done ? "#888" : "inherit" }}>
              {t.title}
            </span>
            <small style={{ color: "#999" }}>{t.id.slice(-6)}</small>
            <button onClick={() => remove(t)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
