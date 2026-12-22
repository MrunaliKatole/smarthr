import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Building2, UserCheck, CalendarClock, Wallet, ArrowRight, Plus } from "lucide-react";
import api from "../services/api";
import Layout from "../components/Layout";
import "./DashboardPages.css";

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

function KpiCard({ label, value, hint, icon: Icon, tone, to }) {
  return (
    <Link to={to} className={`dx-kpi ${tone}`}>
      <div className="dx-kpi-icon"><Icon size={22} /></div>
      <div>
        <span className="dx-kpi-label">{label}</span>
        <strong className="dx-kpi-value">{value}</strong>
        <span className="dx-kpi-hint">{hint}</span>
      </div>
    </Link>
  );
}

function AttendanceRing({ present, total }) {
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct / 100);

  return (
    <div className="dx-ring">
      <svg viewBox="0 0 140 140" width="150" height="150">
        <circle cx="70" cy="70" r={radius} className="dx-ring-bg" />
        <circle
          cx="70" cy="70" r={radius} className="dx-ring-fg"
          strokeDasharray={circumference} strokeDashoffset={offset}
          transform="rotate(-90 70 70)"
        />
      </svg>
      <div className="dx-ring-text">
        <strong>{pct}%</strong>
        <span>present</span>
      </div>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/dashboard");
      setStats(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const total = stats?.totalEmployees ?? 0;
  const present = stats?.presentToday ?? 0;
  const pending = stats?.pendingLeaves ?? 0;

  return (
    <Layout title="Dashboard">
      <div className="dx-header">
        <div>
          <h1>{greeting()} 👋</h1>
          <p>{today}</p>
        </div>
        <Link to="/employees" className="dx-btn"><Plus size={18} /> Add Employee</Link>
      </div>

      {loading ? (
        <>
          <div className="dx-kpis">
            {[1, 2, 3, 4].map((i) => <div key={i} className="dx-skeleton" />)}
          </div>
          <div className="dx-grid">
            {[1, 2, 3].map((i) => <div key={i} className="dx-skeleton tall" />)}
          </div>
        </>
      ) : error ? (
        <div className="dx-error">
          {error} <button onClick={load}>Retry</button>
        </div>
      ) : (
        <>
          <div className="dx-kpis">
            <KpiCard label="Employees" value={total} hint="Registered" icon={Users} tone="purple" to="/employees" />
            <KpiCard label="Departments" value={stats.totalDepartments ?? 0} hint="Active" icon={Building2} tone="blue" to="/departments" />
            <KpiCard label="Present today" value={present} hint={`of ${total} employees`} icon={UserCheck} tone="green" to="/attendance" />
            <KpiCard label="Pending leaves" value={pending} hint="Awaiting approval" icon={CalendarClock} tone="orange" to="/leaves" />
          </div>

          <div className="dx-grid">
            <section className="dx-panel">
              <h3>Today's attendance</h3>
              <p className="dx-sub">Based on check-ins recorded today</p>
              <div className="dx-attendance">
                <AttendanceRing present={present} total={total} />
                <ul className="dx-legend">
                  <li><i className="green" /> Present <strong>{present}</strong></li>
                  <li><i className="red" /> Not checked in <strong>{Math.max(total - present, 0)}</strong></li>
                </ul>
              </div>
              <Link to="/attendance" className="dx-link">View attendance <ArrowRight size={16} /></Link>
            </section>

            <section className="dx-panel">
              <h3>Needs attention</h3>
              <p className="dx-sub">Things waiting for your action</p>
              {pending > 0 ? (
                <div className="dx-alert warn">
                  <CalendarClock size={26} />
                  <div>
                    <strong>{pending} leave request{pending > 1 ? "s" : ""} pending</strong>
                    <span>Employees are waiting for a decision.</span>
                  </div>
                </div>
              ) : (
                <div className="dx-alert ok">
                  <UserCheck size={26} />
                  <div>
                    <strong>All caught up</strong>
                    <span>No leave requests are pending.</span>
                  </div>
                </div>
              )}
              <Link to="/leaves" className="dx-link">Open leave management <ArrowRight size={16} /></Link>
            </section>

            <section className="dx-panel payroll">
              <h3>Payroll</h3>
              <p className="dx-sub">Payslips generated so far</p>
              <div className="dx-big">
                <Wallet size={28} />
                <strong>{stats.totalPayrolls ?? 0}</strong>
                <span>payroll records</span>
              </div>
              <Link to="/payroll" className="dx-link light">Manage payroll <ArrowRight size={16} /></Link>
            </section>
          </div>
        </>
      )}
    </Layout>
  );
}

export default Dashboard;