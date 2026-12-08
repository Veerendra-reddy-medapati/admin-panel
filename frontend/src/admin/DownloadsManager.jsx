import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

const adminConfig = { headers: { "x-admin-key": import.meta.env.VITE_ADMIN_API_KEY || "" } };
const emptyForm = { title: "", type: "audio", url: "", description: "", active: true, order: 0 };

export default function DownloadsManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await API.get("/api/downloads?includeInactive=true", adminConfig);
      setItems(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load download links. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadItems(); }, []);

  const change = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    const payload = { ...form, order: Number(form.order) || 0 };
    try {
      if (editingId) await API.put(`/api/downloads/${editingId}`, payload, adminConfig);
      else await API.post("/api/downloads", payload, adminConfig);
      setForm(emptyForm);
      setEditingId(null);
      await loadItems();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save this download link.");
    } finally {
      setSaving(false);
    }
  };

  const edit = (item) => {
    setEditingId(item._id);
    setForm({ title: item.title || "", type: item.type || "audio", url: item.url || "", description: item.description || "", active: item.active !== false, order: item.order || 0 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this download link?")) return;
    try { await API.delete(`/api/downloads/${id}`, adminConfig); await loadItems(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete this link."); }
  };

  return (
    <main style={{ maxWidth: 850, margin: "24px auto", padding: 20, background: "#fff", borderRadius: 12 }}>
      <p><Link to="/">← Back to Prompts</Link></p>
      <h1>Manage Audio & Video Downloads</h1>
      <p>Add links here. Active links will appear on the website below the prompt content.</p>
      {error && <p role="alert" style={{ color: "#b42318", background: "#fef3f2", padding: 12, borderRadius: 8 }}>{error}</p>}
      <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
        <input name="title" value={form.title} onChange={change} placeholder="Title" required />
        <select name="type" value={form.type} onChange={change}>
          <option value="audio">Audio</option><option value="video">Video</option>
        </select>
        <input name="url" type="url" value={form.url} onChange={change} placeholder="Direct audio/video URL" required />
        <textarea name="description" value={form.description} onChange={change} placeholder="Description (optional)" rows={3} style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }} />
        <label>Display order <input name="order" type="number" value={form.order} onChange={change} /></label>
        <label><input name="active" type="checkbox" checked={form.active} onChange={change} /> Active (show on website)</label>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" disabled={saving}>{saving ? "Saving…" : editingId ? "Update Link" : "Add Link"}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel Edit</button>}
        </div>
      </form>
      <hr />
      <h2>Saved links ({items.length})</h2>
      {loading ? <p>Loading…</p> : items.length === 0 ? <p>No download links added yet.</p> : items.map((item) => (
        <article key={item._id} style={{ border: "1px solid #e5e7eb", borderRadius: 10, padding: 14, marginBottom: 12 }}>
          <strong>{item.title}</strong> · {item.type} · {item.active ? "Active" : "Hidden"}
          <p style={{ overflowWrap: "anywhere" }}>{item.url}</p>
          {item.description && <p>{item.description}</p>}
          <button type="button" onClick={() => edit(item)}>Edit</button>
          <button type="button" onClick={() => remove(item._id)} style={{ marginLeft: 8 }}>Delete</button>
        </article>
      ))}
    </main>
  );
}
