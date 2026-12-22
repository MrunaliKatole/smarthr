import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Search } from "lucide-react";
import api from "../services/api";
import Layout, { Pagination, usePaged, statusTone, statusText } from "../components/Layout";

const PAGE_SIZE = 10;
const TABS = ["ALL", "PENDING", "APPROVED", "REJECTED"];

function Leave() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("ALL");

  const load = async () => {
    setError("");
    try {
      const res = await api.get("/leaves");
      setLeaves(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load leave requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const count = (t) =>
    t === "ALL" ? leaves.length : leaves.filter((l) => String(l.status).toUpperCase() === t).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leaves.filter((l) => {
      const okTab = tab === "ALL" || String(l.status).toUpperCase() === tab;
      const text = `${l.id} ${l.employeeId ?? l.employee?.id ?? ""} ${l.leaveType?.name ?? l.leaveTypeId ?? ""}`.toLowerCase();
      return okTab && (!q || text.includes(q));
    });
  }, [leaves, query, tab]);

  const { page, setPage, pages, items } = usePaged(visible, PAGE_SIZE);

  return (
    <Layout title="Leave Management">
      <div className="pg-head">
        <div>
          <h1>Leave Management</h1>
          <p>Track employee leave requests and their status</p>
        </div>
      </div>

      <div className="card">
        <div className="toolbar">
          <div className="search">
            <Search size={17} />
            <input
              placeholder="Search by ID, employee, type..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
          </div>
          <div className="chips">
            {TABS.map((t) => (
              <button
                key={t}
                className={`chip ${tab === t ? "on" : ""}`}
                onClick={() => { setTab(t); setPage(1); }}
              >
                {statusText(t)}<em>{count(t)}</em>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          [1, 2, 3, 4].map((i) => <div key={i} className="skel-row" />)
        ) : error ? (
          <div className="err-box">{error} <button className="btn ghost" onClick={load}>Retry</button></div>
        ) : items.length === 0 ? (
          <div className="empty">
            <CalendarDays size={40} />
            <strong>No leave requests</strong>
            {leaves.length === 0 ? "Requests will show up here once employees apply." : "Nothing matches your filters."}
          </div>
        ) : (
          <div className="table-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee ID</th>
                  <th>Leave type</th>
                  <th>Start date</th>
                  <th>End date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((leave) => (
                  <tr key={leave.id}>
                    <td className="mono">#{leave.id}</td>
                    <td className="mono">{leave.employeeId ?? leave.employee?.id ?? "-"}</td>
                    <td>{leave.leaveType?.name ?? leave.leaveTypeId ?? "-"}</td>
                    <td>{leave.startDate ?? "-"}</td>
                    <td>{leave.endDate ?? "-"}</td>
                    <td>
                      <span className={`badge ${statusTone(leave.status)}`}>{statusText(leave.status)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination page={page} pages={pages} total={visible.length} size={PAGE_SIZE} onChange={setPage} />
      </div>
    </Layout>
  );
}

export default Leave;