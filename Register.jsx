import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError("Please fill all fields. Password must be at least 6 characters.");
      return;
    }

    try {
      await axios.post(`${API_URL}/auth/register`, {
        name,
        email,
        password,
        role: "student",
      });
      setSuccess("Student account created. Redirecting to login...");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#080d14] text-slate-200 flex flex-col">
      <div className="bg-[#0d1b33] border-b border-slate-800 px-6 py-3 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">
            COMSATS University Islamabad — Sahiwal Campus
          </div>
          <div className="text-[11px] text-teal-400">Student Account Registration</div>
        </div>
        <span className="text-[11px] text-slate-400">Sahiwal Campus</span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-[#0f1724] border border-slate-800 rounded-md overflow-hidden">
          <div className="bg-[#132238] px-6 py-4 border-b border-slate-800">
            <h1 className="text-base font-semibold text-white">Student Registration</h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Register with your name, registration ID, and campus email
            </p>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-4 px-3 py-2 rounded bg-red-950/70 border border-red-800 text-red-200 text-xs">
                {error}
              </div>
            )}
            {success && (
              <div className="mb-4 px-3 py-2 rounded bg-teal-950/70 border border-teal-800 text-teal-200 text-xs">
                {success}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Full Name &amp; Reg. No.
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Hanan Farooq (SP23-BSE-045)"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Campus Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@cuisahiwal.edu.pk"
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
                  placeholder="At least 6 characters"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded bg-teal-600 hover:bg-teal-500 text-white text-sm font-medium transition cursor-pointer"
              >
                Create Student Account
              </button>
            </form>

            <div className="mt-4 text-xs text-slate-400">
              Already registered?{" "}
              <Link to="/login" className="text-teal-400 hover:underline font-medium">
                Sign in here
              </Link>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-[#0b121e] border-t border-slate-800/80 px-6 py-2.5 text-[11px] text-slate-500">
        COMSATS University Islamabad, Sahiwal Campus
      </footer>
    </div>
  );
}