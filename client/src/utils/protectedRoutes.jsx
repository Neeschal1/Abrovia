import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import checkAuth from "../services/auth/checkAuth";

const ProtectedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      const result = await checkAuth();

      setAuthenticated(result.authenticated);
      setLoading(false);
    };

    verifyUser();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return authenticated ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;