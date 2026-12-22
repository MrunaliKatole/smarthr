import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, Clock, Pencil, Plus, Search, Trash2, Wallet } from "lucide-react";
import api from "../services/api";
import Layout, {
  Modal, ConfirmDialog, Pagination, usePaged,
  inr, monthName, statusTone, statusText, apiError,
} from "../components/Layout";

const PAGE_SIZE = 8;

const initialForm = {
  employeeId: "", payMonth: "", payYear: "", basicSalary: "",
  allowances: "", deductions: "", paymentDate: "", paymentStatus: "PENDING",
};

function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    setError("");
    try {
      const res = await api.get("/payroll");
      setPayrolls(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load payroll records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const totals = useMemo(() => {
    const isPaid = (p) => String(p.paymentStatus).toUpperCase() === "PAID";
    return {
      net: payrolls.reduce((s, p) => s + (Number(p.netSalary) || 0), 0),
      paid: payrolls.filter(isPaid).length,
      pending: payrolls.filter((p) => !isPaid(p)).length,
    };
  }, [payrolls]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return payrolls.filter((p) =>
      `${p.employeeName ?? ""} ${p.employeeId ?? ""} ${p.payMonth}/${p.payYear}`.toLowerCase().includes(q)
    );
  }, [payrolls, query]);

  const { page, setPage, pages, items } = usePaged(visible, PAGE_SIZE);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      employeeId: item.employeeId ?? "",
      payMonth: item.payMonth ?? "",
      payYear: item.payYear ?? "",
      basicSalary: item.basicSalary ?? "",
      allowances: item.allowances ?? "",
      deductions: item.deductions ?? "",
      paymentDate: item.paymentDate ?? "",
      paymentStatus: item.paymentStatus ?? "PENDING",
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      employeeId: Number(form.employeeId),
      payMonth: Number(form.payMonth),
      payYear: Number(form.payYear),
      basicSalary: Number(form.basicSalary),
      allowances: Number(form.allowances || 0),
      deductions: Number(form.deductions || 0),
      paymentDate: form.paymentDate,
      paymentStatus: form.paymentStatus,
    };

    try {
      if (editingId !== null) {
        await api.put(`/payroll/${editingId}`, payload);
        toast.success("Payroll updated");
      } else {
        await api.post("/payroll", payload);
        toast.success("Payroll added");
      }
      setShowForm(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error(apiError(err, "Unable to save payroll. Please check the details."));
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/payroll/${toDelete.id}`);
      toast.success("Payroll deleted");
      setToDelete(null);
      load();
    } catch (err) {
      console.error(err);
      toast.error(apiError(err, "Unable to delete payroll."));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout title="Payroll">
      <div className="pg-head">
        <div>
          <h1>Payroll</h1>
          <p>Manage employee salary records</p>
        </div>
        <button className="btn primary" onClick={openAdd}>
          <Plus size={18} /> Add Payroll
        </button>
      </div>

      <div className="stat-row">
        <div className="stat">
          <div className="stat-ic purple"><Wallet size={22} /></div>
          <div><span>Total net salary</span><strong>{inr(totals.net)}</strong></div>
        </div>
        <div className="stat">
          <div className="stat-ic green"><CheckCircle2 size={22} /></div>
          <div><span>Paid</span><strong>{totals.paid}</strong></div>
        </div>
        <div className="stat">
          <div className="stat-ic orange"><Clock size={22} /></div>
          <div><span>Pending</span><strong>{totals.pending}</strong></div>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search">
            <Search size={17} />
            <input
              placeholder="Search employee or period..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
          </div>
        </div>

        {loading ? (
          [1, 2, 3, 4].map((i) => <div key={i} className="skel-row" />)
        ) : error ? (
          <div className="err-box">{error} <button className="btn ghost" onClick={load}>Retry</button></div>
        ) : items.length === 0 ? (
          <div className="empty">
            <Wallet size={40} />
            <strong>No payroll records</strong>
            {payrolls.length === 0 ? "Click “Add Payroll” to create the first one." : "Nothing matches your search."}
          </div>
        ) : (
          <div className="table-wrap">
            <table className="tbl" style={{ minWidth: 980 }}>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Period</th>
                  <th className="num">Basic</th>
                  <th className="num">Allowances</th>
                  <th className="num">Deductions</th>
                  <th className="num">Net salary</th>
                  <th>Paid on</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="person">
                        <div>
                          <strong>{p.employeeName || `Employee #${p.employeeId ?? "-"}`}</strong>
                          <span>ID {p.employeeId ?? "-"}</span>
                        </div>
                      </div>
                    </td>
                    <td>{monthName(p.payMonth)} {p.payYear}</td>
                    <td className="num mono">{inr(p.basicSalary)}</td>
                    <td className="num mono">{inr(p.allowances)}</td>
                    <td className="num mono">{inr(p.deductions)}</td>
                    <td className="num mono"><strong>{inr(p.netSalary)}</strong></td>
                    <td>{p.paymentDate || "-"}</td>
                    <td>
                      <span className={`badge ${statusTone(p.paymentStatus)}`}>{statusText(p.paymentStatus)}</span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="icon-btn" aria-label="Edit" onClick={() => openEdit(p)}>
                          <Pencil size={15} />
                        </button>
                        <button className="icon-btn del" aria-label="Delete" onClick={() => setToDelete(p)}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} pages={pages} total={visible.length} size={PAGE_SIZE} onChange={setPage} />
      </div>

      {showForm && (
        <Modal title={editingId !== null ? "Edit Payroll" : "Add Payroll"} wide onClose={() => setShowForm(false)}>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label className="field">
                <span>Employee ID</span>
                <input type="number" name="employeeId" min="1" value={form.employeeId} onChange={handleChange} required />
              </label>

              <label className="field">
                <span>Pay month</span>
                <select name="payMonth" value={form.payMonth} onChange={handleChange} required>
                  <option value="">Select month</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {new Date(2000, i).toLocaleString("en", { month: "long" })}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Pay year</span>
                <input type="number" name="payYear" min="2000" value={form.payYear} onChange={handleChange} required />
              </label>

              <label className="field">
                <span>Basic salary (₹)</span>
                <input type="number" name="basicSalary" min="0" step="0.01" value={form.basicSalary} onChange={handleChange} required />
              </label>

              <label className="field">
                <span>Allowances (₹)</span>
                <input type="number" name="allowances" min="0" step="0.01" value={form.allowances} onChange={handleChange} />
              </label>

              <label className="field">
                <span>Deductions (₹)</span>
                <input type="number" name="deductions" min="0" step="0.01" value={form.deductions} onChange={handleChange} />
              </label>

              <label className="field">
                <span>Payment date</span>
                <input type="date" name="paymentDate" value={form.paymentDate} onChange={handleChange} required />
              </label>

              <label className="field">
                <span>Payment status</span>
                <select name="paymentStatus" value={form.paymentStatus} onChange={handleChange} required>
                  <option value="PENDING">Pending</option>
                  <option value="PAID">Paid</option>
                </select>
              </label>
            </div>

            <div className="form-actions">
              <button type="button" className="btn ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn primary" disabled={saving}>
                {saving ? "Saving..." : editingId !== null ? "Update Payroll" : "Save Payroll"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete payroll record?"
          message={`Payroll for ${monthName(toDelete.payMonth)} ${toDelete.payYear} will be removed. This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </Layout>
  );
}

export default Payroll;