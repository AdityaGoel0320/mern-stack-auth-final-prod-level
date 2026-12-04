import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api"; // Path to your configured axios instance
import { getApiErrorMessage } from "../utils/apiError";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const sessionExpired = new URLSearchParams(location.search).get("session") === "expired";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(() => {
    if (location.state?.successMessage) {
      return { type: "success", message: location.state.successMessage };
    }
    if (location.state?.authMessage) {
      return { type: "info", message: location.state.authMessage };
    }
    return null;
  });
  const [error, setError] = useState(
    sessionExpired ? "Your session expired. Please sign in again." : ""
  );

  const handleChange = (e) => {
    setError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setNotice(null);
    setLoading(true);

    try {
      await api.post("/auth/login", formData);

      await navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (error) {
      console.error(error);
      setError(getApiErrorMessage(error, "We couldn't sign you in. Check your details and try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f5f8f6] p-4 sm:p-6 lg:p-8">
      {/* Background Decorative Ambient Glows for Modern SaaS Vibe */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-linear-to-b from-emerald-50 to-transparent" />

      {/* Login Card */}
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/4 sm:p-9">
        
        {/* Header / Logo */}
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-lg shadow-emerald-900/15">
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome back
          </h1>
          <p className="text-sm text-slate-500">
            Enter your credentials to access your workspace
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {notice && !error && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-4 py-3 text-sm ${
                notice.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-sky-200 bg-sky-50 text-sky-800"
              }`}
            >
              <p>{notice.message}</p>
            </div>
          )}
          {error && (
            <div role="alert" aria-live="assertive" className="flex items-center gap-3 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center font-bold leading-none" aria-hidden="true">!</span>
              <p>{error}</p>
            </div>
          )}
          {/* Email Input */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Email Address
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                name="email"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                required
              />
            </div>
          </div>

          {/* Password Input with Show/Hide Eye Toggle */}
          <div className="space-y-1.5">
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Password
              </label>
            </div>

            <div className="relative flex items-center">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-4 pr-11 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                required
              />

              {/* Eye Toggle Button */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 inline-flex h-7 w-7 items-center justify-center text-slate-400 hover:text-indigo-600 focus:outline-none p-1 rounded-lg transition-colors duration-200"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  /* Eye Off Icon */
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform duration-200 ease-in-out scale-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.02 10.02 0 012.122-.063c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18M9.88 9.88a3 3 0 104.24 4.24"
                    />
                  </svg>
                ) : (
                  /* Eye Icon */
                  <svg
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform duration-200 ease-in-out scale-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center rounded-lg bg-emerald-800 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Signing in...
              </span>
            ) : (
              "Sign in to account"
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-emerald-800 transition-colors hover:text-emerald-700"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}