import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your CUI Sahiwal email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/auth/login`, { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080d14] text-slate-200 flex flex-col">
      {/* Top COMSATS Banner */}
      <div className="bg-[#0d1b33] border-b border-slate-800 px-6 py-3 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white tracking-wide">
            COMSATS University Islamabad — Sahiwal Campus
          </div>
          <div className="text-[11px] text-teal-400">
            COMSATS Road, off GT Road, Sahiwal • Campus Maintenance &amp; Support
          </div>
        </div>
        <span className="hidden sm:inline-block text-[11px] px-2.5 py-1 rounded bg-[#14294d] text-slate-200 border border-slate-700/70">
          Sahiwal Campus
        </span>
      </div>

      {/* Login Form Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-[#0f1724] border border-slate-800 rounded-md overflow-hidden">
          <div className="bg-[#132238] px-6 py-4 border-b border-slate-800">
            <h1 className="text-base font-semibold text-white">Portal Sign In</h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Sign in with your campus student or maintenance administrator account
            </p>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-4 px-3 py-2 rounded bg-red-950/70 border border-red-800 text-red-200 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Email / Registration ID
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sp23-bse-000@cuisahiwal.edu.pk"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded bg-teal-600 hover:bg-teal-500 text-white text-sm font-medium transition cursor-pointer disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="mt-5 pt-3.5 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
              <div className="font-medium text-slate-300">Demo Accounts:</div>
              <div>
                Admin (Maintenance/ITC): <span className="text-teal-300">admin@campus.edu</span> /{" "}
                <span className="text-teal-300">admin123</span>
              </div>
              <div>
                Student (CUI Sahiwal): <span className="text-teal-300">student@campus.edu</span> /{" "}
                <span className="text-teal-300">student123</span>
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-400">
              New student at Sahiwal Campus?{" "}
              <Link to="/register" className="text-teal-400 hover:underline font-medium">
                Register here
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0b121e] border-t border-slate-800/80 px-6 py-2.5 text-[11px] text-slate-500 flex flex-wrap justify-between gap-2">
        <span>COMSATS University Islamabad, Sahiwal Campus</span>
        <span>Facilities &amp; Lab Maintenance Desk</span>
      </footer>
    </div>
  );
}