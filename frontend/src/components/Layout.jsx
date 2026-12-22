import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, Building2, Clock,
  CalendarDays, Wallet, LogOut, Menu, X,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import "./Layout.css";

/* ---------- Helpers (pages inhe import karte hain) ---------- */

export const inr = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(n) || 0);

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";

// "checkInTime" -> "Check In Time"
export const prettify = (key) =>
  key.replace(/([A-Z])/g, " $1").replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

export const statusTone = (status = "") => {
  const s = String(status).toUpperCase();
  if (["APPROVED", "PAID", "PRESENT", "ACTIVE"].includes(s)) return "green";
  if (["PENDING", "HALF_DAY", "ON_LEAVE", "GENERATED"].includes(s)) return "orange";
  if (["REJECTED", "ABSENT", "CANCELLED", "INACTIVE"].includes(s)) return "red";
  return "gray";
};

export const statusText = (status) =>
  String(status ?? "-").replace(/_/g, " ").toLowerCase().replace(/^./, (c) => c.toUpperCase());

export const monthName = (m) =>
  new Date(2000, Number(m) - 1).toLocaleString("en", { month: "short" });

export const apiError = (err, fallback) =>
  err?.response?.data?.message ||
  (typeof err?.response?.data === "string" ? err.response.data : "") ||
  fallback;

export function usePaged(list, size = 8) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(page, pages);
  return {
    page: current,
    setPage,
    pages,
    items: list.slice((current - 1) * size, current * size),
  };
}

/* ---------- Shared components ---------- */

export function Modal({ title, onClose, children, wide = false }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="ui-overlay" onMouseDown={onClose}>
      <div
        className={`ui-modal ${wide ? "wide" : ""}`}
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="ui-modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="ui-modal-body">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({ title, message, confirmText = "Delete", busy, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="confirm-text">{message}</p>
      <div className="form-actions">
        <button className="btn ghost" onClick={onCancel}>Cancel</button>
        <button className="btn danger" onClick={onConfirm} disabled={busy}>
          {busy ? "Please wait..." : confirmText}
        </button>
      </div>
    </Modal>
  );
}

export function Pagination({ page, pages, total, size, onChange }) {
  if (total === 0) return null;
  const from = (page - 1) * size + 1;
  const to = Math.min(page * size, total);

  return (
    <div className="pager">
      <span>Showing {from}–{to} of {total}</span>
      <div className="pager-btns">
        <button className="icon-btn" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
          <ChevronLeft size={18} />
        </button>
        <span className="pager-now">Page {page} / {pages}</span>
        <button className="icon-btn" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

/* ---------- Layout (sidebar + topbar) ---------- */

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Employees", path: "/employees", icon: Users },
  { name: "Departments", path: "/departments", icon: Building2 },
  { name: "Attendance", path: "/attendance", icon: Clock },
  { name: "Leave Management", path: "/leaves", icon: CalendarDays },
  { name: "Payroll", path: "/payroll", icon: Wallet },
];

// Reads name/role from the JWT so the header is not hardcoded.
function getUser() {
  try {
    const token = localStorage.getItem("token");
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
    );
    const raw = payload.role || payload.roles || payload.authorities || "";
    const role = String(Array.isArray(raw) ? raw[0] : raw).replace("ROLE_", "");
    return { name: payload.sub || "User", role };
  } catch {
    return { name: "User", role: "" };
  }
}

function Layout({ title, children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="shell">
      <aside className={`shell-sidebar ${open ? "open" : ""}`}>
        <div className="shell-brand">
          <div className="shell-logo">S</div>
          <div>
            <strong>SmartHR</strong>
            <span>HRMS Platform</span>
          </div>
          <button className="shell-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="shell-nav">
          {menu.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? "shell-link active" : "shell-link")}
            >
              <Icon size={19} />
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>

        <button className="shell-logout" onClick={logout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {open && <div className="shell-overlay" onClick={() => setOpen(false)} />}

      <div className="shell-main">
        <header className="shell-topbar">
          <button className="shell-burger" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <div className="shell-crumb">
            <span>Workspace</span> / <strong>{title}</strong>
          </div>
          <div className="shell-profile">
            <div className="shell-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="shell-profile-text">
              <strong>{user.name}</strong>
              {user.role && <span>{user.role}</span>}
            </div>
          </div>
        </header>

        <main className="shell-content">{children}</main>
      </div>
    </div>
  );
}

export default Layout;