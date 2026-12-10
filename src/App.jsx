/* Legacy Todo UI replaced by the authenticated TaskFlow application.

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

  const uploadImages = async (todo, files) => {
    try {
      for (const file of files) {
        const signed = await api(`/${todo.id}/images/presign`, { method: "POST", body: JSON.stringify({ fileName: file.name, contentType: file.type, size: file.size }) });
        const upload = await fetch(signed.uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
        if (!upload.ok) throw new Error(`S3 upload failed: ${upload.status}`);
        await api(`/${todo.id}/images`, { method: "POST", body: JSON.stringify({ imageId: signed.imageId, key: signed.key, fileName: file.name, contentType: file.type, size: file.size }) });
      }
      await load();
    } catch (e) { setError(e.message); }
  };

  const removeImage = async (todo, image) => {
    try {
      await api(`/${todo.id}/images/${image.id}`, { method: "DELETE" });
      await load();
    } catch (e) { setError(e.message); }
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
          <li key={t.id} style={{ padding: "10px 0", borderBottom: "1px solid #ddd" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t)} />
            <span style={{ flex: 1, textDecoration: t.done ? "line-through" : "none", color: t.done ? "#888" : "inherit" }}>
              {t.title}
            </span>
            <small style={{ color: "#999" }}>{t.id.slice(-6)}</small>
            <button onClick={() => remove(t)}>✕</button>
            </div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, margin: "8px 0 0 28px" }}>
              <label style={{ cursor: "pointer", color: "#2457a7" }}>
                Attach images
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={(e) => { uploadImages(t, Array.from(e.target.files || [])); e.target.value = ""; }} />
              </label>
              {(t.images || []).map((image) => (
                <span key={image.id} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <a href={image.url} target="_blank" rel="noreferrer" title={image.name}>
                    <img src={image.url} alt={image.name} style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 4 }} />
                  </a>
                  <button aria-label={`Remove ${image.name}`} onClick={() => removeImage(t, image)}>×</button>
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
*/

export { default } from "./ConnectedTaskFlow.jsx";
