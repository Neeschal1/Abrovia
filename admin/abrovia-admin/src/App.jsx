import { useState } from "react";
import { Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { adminLogin, adminLogout } from "./api";
import Dashboard from "./pages/Dashboard.jsx";
import Users from "./pages/Users.jsx";
import UserDetail from "./pages/UserDetail.jsx";
import Payments from "./pages/Payments.jsx";
import Reviews from "./pages/Reviews.jsx";
import Notifications from "./pages/Notifications.jsx";
import Analytics from "./pages/Analytics.jsx";
import Admins from "./pages/Admins.jsx";

const LINKS = [
  ["Dashboard", "/"],
  ["Users", "/users"],
  ["Payments", "/payments"],
  ["Reviews", "/reviews"],
  ["Notifications", "/notifications"],
  ["API Analytics", "/analytics"],
  ["Admins", "/admins"],
];

function Login({ onDone }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const { status, data } = await adminLogin(username.trim(), password);
    setBusy(false);
    if (status === 200) {
      onDone(data.data);
    } else if (status === 404) {
      setError("Backend too old: redeploy the server (latest main) on Render, then retry.");
    } else {
      setError(data?.detail || "Invalid credentials. Try again.");
    }
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <h1>Abrovia Admin</h1>
        <p>Sign in every time you open this panel.</p>
        {error && <p className="form-error">{error}</p>}
        <div className="field">
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>
        <button className="btn block" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function Shell({ admin, onLogout }) {
  const navigate = useNavigate();
  const quit = async () => {
    await adminLogout();
    onLogout();
    navigate("/", { replace: true });
  };
  return (
    <div>
      <div className="mobilenav">
        {LINKS.map(([label, to]) => (
          <NavLink key={to} to={to} end={to === "/"}>
            {label}
          </NavLink>
        ))}
      </div>
      <div className="shell">
        <aside className="sidebar">
          <div className="brand">
            Abrovia<small>admin panel</small>
          </div>
          <nav className="nav">
            {LINKS.map(([label, to]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="admin-chip">
            Signed in as <strong>{admin.username}</strong>
            <button onClick={quit}>Log out</button>
          </div>
        </aside>
        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/admins" element={<Admins />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  // In-memory only: a fresh page load always lands on the login screen,
  // so credentials are asked every time the panel URL is hit.
  const [admin, setAdmin] = useState(null);
  if (!admin) return <Login onDone={setAdmin} />;
  return <Shell admin={admin} onLogout={() => setAdmin(null)} />;
}
