import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import checkAuth from "../services/auth/checkAuth";

const AuthLoading = () => (
  <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-background">
    <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-border border-t-primary" />
    <p className="text-[13px] font-medium text-mutedtext">Checking your session…</p>
  </div>
);

const PublicRoute = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;
    const verifyUser = async () => {
      const result = await checkAuth();
      if (!mounted) return;

      setAuthenticated(result.authenticated);
      setLoading(false);
    };

    verifyUser();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return <AuthLoading />;
  }

  return authenticated ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Outlet />
  );
};

export default PublicRoute;
