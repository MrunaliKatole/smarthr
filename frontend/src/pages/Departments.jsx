import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Building2, Pencil, Plus, Trash2 } from "lucide-react";
import api from "../services/api";
import Layout, { Modal, ConfirmDialog, apiError } from "../components/Layout";

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setError("");
    try {
      const res = await api.get("/departments");
      setDepartments(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load departments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setEditId(null);
    setName("");
    setDescription("");
    setShowForm(true);
  };

  const openEdit = (dept) => {
    setEditId(dept.id);
    setName(dept.name);
    setDescription(dept.description || "");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = { name, description };
      if (editId) {
        await api.put(`/departments/${editId}`, data);
        toast.success("Department updated");
      } else {
        await api.post("/departments", data);
        toast.success("Department added");
      }
      setShowForm(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error(apiError(err, "Something went wrong. Please try again."));
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/departments/${toDelete.id}`);
      toast.success("Department deleted");
      setToDelete(null);
      load();
    } catch (err) {
      console.error(err);
      toast.error(apiError(err, "Department could not be deleted (it may have employees)."));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout title="Departments">
      <div className="pg-head">
        <div>
          <h1>Departments</h1>
          <p>{departments.length} departments in your company</p>
        </div>
        <button className="btn primary" onClick={openAdd}>
          <Plus size={18} /> Add Department
        </button>
      </div>

      {loading ? (
        <div className="dept-grid">
          {[1, 2, 3].map((i) => <div key={i} className="skel-row" style={{ height: 150, margin: 0 }} />)}
        </div>
      ) : error ? (
        <div className="err-box">{error} <button className="btn ghost" onClick={load}>Retry</button></div>
      ) : departments.length === 0 ? (
        <div className="card empty">
          <Building2 size={40} />
          <strong>No departments yet</strong>
          Click “Add Department” to create one.
        </div>
      ) : (
        <div className="dept-grid">
          {departments.map((dept) => (
            <div className="dept-card" key={dept.id}>
              <div className="dept-top">
                <div className="dept-ic"><Building2 size={22} /></div>
                <div className="dept-actions">
                  <button className="icon-btn" aria-label="Edit" onClick={() => openEdit(dept)}>
                    <Pencil size={15} />
                  </button>
                  <button className="icon-btn del" aria-label="Delete" onClick={() => setToDelete(dept)}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <h3>{dept.name}</h3>
              <p>{dept.description || "No description added."}</p>
              <small>ID #{dept.id}</small>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <Modal title={editId ? "Edit Department" : "Add Department"} onClose={() => setShowForm(false)}>
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ gridTemplateColumns: "1fr" }}>
              <label className="field">
                <span>Department name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
              <label className="field">
                <span>Description</span>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="btn ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn primary" disabled={saving}>
                {saving ? "Saving..." : editId ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete department?"
          message={`“${toDelete.name}” will be removed. This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </Layout>
  );
}

export default Departments;