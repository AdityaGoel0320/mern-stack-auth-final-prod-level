import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../../services/api";
import { getApiErrorMessage } from "../../utils/apiError";

const ProtectedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [attempt, setAttempt] = useState(0);

  const location = useLocation();

  useEffect(() => {
    let isActive = true;

    const checkAuthentication = async () => {
      try {
        setLoading(true);
        setRequestError("");
        await api.get("/user/getProfile");

        if (isActive) setAuthenticated(true);
      } catch (error) {
        if (isActive && error.response?.status === 401) {
          setAuthenticated(false);
        } else if (isActive) {
          setRequestError(getApiErrorMessage(error, "We couldn't verify your session. Please try again."));
        }
      } finally {
        if (isActive) setLoading(false);
      }
    };

    void checkAuthentication();
    return () => { isActive = false; };
  }, [attempt]);

  // Don't redirect while authentication is being checked.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f5f8f6] p-6">
        <output className="flex items-center gap-3 text-sm font-medium text-slate-600" aria-live="polite">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-700" />
          Checking your session...
        </output>
      </div>
    );
  }

  if (requestError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f8f6] p-6">
        <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 text-center shadow-lg shadow-slate-900/4" aria-labelledby="connection-error-title">
          <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-amber-50 text-lg font-bold text-amber-700" aria-hidden="true">!</div>
          <h1 id="connection-error-title" className="text-lg font-semibold text-slate-900">We couldn’t verify your session</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600" role="alert">{requestError}</p>
          <button type="button" onClick={() => { setRequestError(""); setLoading(true); setAttempt((value) => value + 1); }} className="mt-6 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">
            Try again
          </button>
        </section>
      </main>
    );
  }

  // Authentication failed even after refresh attempt.
  if (!authenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location, authMessage: "Please sign in to continue to your account." }}
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;