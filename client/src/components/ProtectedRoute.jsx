import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { tokenKey } from "../services/api";
import { PageMessage } from "./Feedback";

export default function ProtectedRoute() {
  const { user, loading, sessionError, retrySession, logout } = useAuth();
  const location = useLocation();

  if (loading) return <PageMessage>Checking your session…</PageMessage>;
  if (user) return <Outlet />;
  if (sessionError && localStorage.getItem(tokenKey)) {
    return (
      <PageMessage error>
        {sessionError}{" "}
        <button type="button" onClick={retrySession} className="font-semibold underline">Retry</button>
        {" · "}
        <button type="button" onClick={logout} className="font-semibold underline">Log in again</button>
      </PageMessage>
    );
  }
  return <Navigate to="/login" replace state={{ from: location }} />;
}
