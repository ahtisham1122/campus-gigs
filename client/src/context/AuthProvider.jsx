import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import api, { apiError, sessionExpiredEvent, tokenKey } from "../services/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(tokenKey)));
  const [sessionError, setSessionError] = useState("");
  const [restoreAttempt, setRestoreAttempt] = useState(0);

  useEffect(() => {
    const onExpired = () => {
      setUser(null);
      setLoading(false);
      setSessionError("Your session ended. Log in again.");
    };
    window.addEventListener(sessionExpiredEvent, onExpired);
    return () => window.removeEventListener(sessionExpiredEvent, onExpired);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(tokenKey);
    if (!token) return;

    const controller = new AbortController();
    const isCurrent = () => !controller.signal.aborted && localStorage.getItem(tokenKey) === token;

    api.get("/auth/me", { signal: controller.signal })
      .then(({ data }) => {
        if (isCurrent()) setUser(data.user);
      })
      .catch((error) => {
        if (isCurrent()) setSessionError(apiError(error, "Could not restore your session."));
      })
      .finally(() => {
        if (isCurrent()) setLoading(false);
      });
    return () => controller.abort();
  }, [restoreAttempt]);

  async function authenticate(path, details) {
    const { data } = await api.post(path, details, { skipAuth: true });
    localStorage.setItem(tokenKey, data.token);
    setUser(data.user);
    setSessionError("");
    setLoading(false);
  }

  function logout() {
    localStorage.removeItem(tokenKey);
    setUser(null);
    setSessionError("");
    setLoading(false);
  }

  function retrySession() {
    setLoading(true);
    setSessionError("");
    setRestoreAttempt((attempt) => attempt + 1);
  }

  return (
    <AuthContext.Provider value={{
      user, loading, sessionError, retrySession, logout, setUser,
      login: (details) => authenticate("/auth/login", details),
      register: (details) => authenticate("/auth/register", details),
    }}>
      {children}
    </AuthContext.Provider>
  );
}
