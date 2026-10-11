import { useState } from "react";
import { Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { adminLogin, adminLogout, setAdminToken, API_BASE } from "./api";
import { useTheme } from "./theme.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Users from "./pages/Users.jsx";
import UserDetail from "./pages/UserDetail.jsx";
import Payments from "./pages/Payments.jsx";
import Reviews from "./pages/Reviews.jsx";
import Notifications from "./pages/Notifications.jsx";
import Analytics from "./pages/Analytics.jsx";
import Admins from "./pages/Admins.jsx";
import Services from "./pages/Services.jsx";

const LINKS = [
  ["Dashboard", "/"],
  ["Users", "/users"],
  ["Payments", "/payments"],
  ["Services", "/services"],
  ["Reviews", "/reviews"],
  ["Notifications", "/notifications"],
  ["API Analytics", "/analytics"],
  ["Admins", "/admins"],
];

export const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-mutedtext transition-all duration-200 hover:bg-primarylight hover:text-primary sm:h-10 sm:w-10 ${className}`}
    >
      {isDark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
      )}
    </button>
  );
};

function Login({ onDone }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      setAdminToken(data.data?.token);
      onDone(data.data);
    } else if (status === 0) {
      setError(`Cannot reach the API server at ${API_BASE}. Check your connection, then retry.`);
    } else if (status === 404) {
      setError("Backend too old: redeploy the server (latest main) on Render, then retry.");
    } else {
      setError(data?.detail || "Invalid credentials. Try again.");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4 py-8">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8"
      >
        <h1 className="text-2xl font-bold text-text">Abrovia Admin</h1>
        <p className="mt-1 text-[13px] text-mutedtext">Sign in every time you open this panel.</p>
        {error && (
          <p className="mt-4 rounded-xl bg-error/10 p-2.5 text-[12px] font-medium text-error">{error}</p>
        )}
        <label className="mt-4 block text-[12px] font-semibold text-text">
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
            className="mt-1.5 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
          />
        </label>
        <label className="mt-3 block text-[12px] font-semibold text-text">
          Password
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="mt-1.5 h-12 w-full rounded-xl border border-border bg-background px-4 pr-16 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-[11px] font-bold text-mutedtext transition hover:text-primary"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </label>
        <button
          disabled={busy}
          className="mt-5 flex h-12 w-full cursor-pointer items-center justify-center rounded-[20px] bg-primary px-7 text-[13px] font-semibold text-white shadow-sm transition hover:bg-primarydark disabled:cursor-wait disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <p className="mt-3 text-center font-mono text-[10px] text-mutedtext">{API_BASE}</p>
      </form>
    </div>
  );
}

const navCls = ({ isActive }) =>
  `flex h-11 items-center gap-3 rounded-xl border px-3.5 text-sm transition-all duration-200 sm:h-12 sm:text-[15px] ${
    isActive
      ? "border-primary bg-primary font-medium text-white shadow-sm"
      : "border-transparent font-normal text-mutedtext hover:bg-primarylight hover:text-primary"
  }`;

function Shell({ admin, onLogout }) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const quit = async () => {
    await adminLogout();
    setAdminToken(null);
    onLogout();
    navigate("/", { replace: true });
  };

  const nav = (
    <nav className="flex-1 space-y-1.5 overflow-y-auto">
      {LINKS.map(([label, to]) => (
        <NavLink key={to} to={to} end={to === "/"} className={navCls} onClick={() => setMobileOpen(false)}>
          <span className="truncate">{label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-background">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] lg:hidden"
        />
      )}
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 border-r border-border bg-surface transition-all duration-200 lg:block">
        <div className="flex h-full flex-col px-4 py-5">
          <div className="mb-6 px-2 leading-none">
            <div className="text-[22px] font-medium tracking-[-0.5px] text-text">Abrovia</div>
            <div className="mt-1 text-[9px] font-medium tracking-wide text-mutedtext">ADMIN PANEL</div>
          </div>
          {nav}
          <div className="mt-4 shrink-0 border-t border-border pt-4 text-[12px] text-mutedtext">
            Signed in as <span className="font-semibold text-text">{admin.username}</span>
            <button
              type="button"
              onClick={quit}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-transparent text-sm font-normal text-mutedtext transition hover:bg-primarylight hover:text-primary"
            >
              Log out
            </button>
          </div>
        </div>
      </aside>

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 border-r border-border bg-surface shadow-xl transition-all duration-200 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col px-4 py-5">
          <div className="mb-6 flex items-center justify-between px-2">
            <div className="leading-none">
              <div className="text-[22px] font-medium text-text">Abrovia</div>
              <div className="mt-1 text-[9px] font-medium tracking-wide text-mutedtext">ADMIN PANEL</div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-mutedtext hover:bg-primarylight hover:text-primary"
            >
              ✕
            </button>
          </div>
          {nav}
          <div className="mt-4 shrink-0 border-t border-border pt-4 text-[12px] text-mutedtext">
            Signed in as <span className="font-semibold text-text">{admin.username}</span>
            <button
              type="button"
              onClick={quit}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center rounded-xl text-sm text-mutedtext hover:bg-primarylight hover:text-primary"
            >
              Log out
            </button>
          </div>
        </div>
      </aside>

      <div className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-mutedtext hover:bg-primarylight hover:text-primary lg:hidden"
            >
              ☰
            </button>
            <h1 className="truncate text-sm font-medium text-text sm:text-[15px]">Admin Panel</h1>
          </div>
          <ThemeToggle />
        </header>
        <main className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetail />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/services" element={<Services />} />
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
