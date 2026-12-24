import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";
const CATEGORIES = ["Classrooms", "Laboratories", "Furniture", "Electricity", "Internet"];
const SAHIWAL_LOCATIONS = [
  "CS Lab 1 (Academic Block)",
  "CS Lab 2 (Academic Block)",
  "Computing Lab 3",
  "Biosciences Lab — Sahiwal Campus",
  "Room A-104 (Block A)",
  "Room B-202 (Block B)",
  "Central Library — Sahiwal Campus",
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const [complaints, setComplaints] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const headers = { Authorization: `Bearer ${token}` };

  const fetchMyComplaints = async () => {
    try {
      const res = await axios.get(`${API_URL}/complaints/my`, { headers });
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMyComplaints();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title.trim() || !category || !location.trim() || description.trim().length < 5) {
      setError(
        "Please enter a subject, select a category, specify a Sahiwal campus location, and write at least 5 characters in description."
      );
      return;
    }

    try {
      await axios.post(
        `${API_URL}/complaints`,
        {
          title: title.trim(),
          category,
          location: location.trim(),
          description: description.trim(),
        },
        { headers }
      );
      setSuccess("Complaint logged successfully.");
      setTitle("");
      setCategory("");
      setLocation("");
      setDescription("");
      fetchMyComplaints();
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit complaint.");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const statusBadge = (status) => {
    if (status === "Resolved") return "text-emerald-300 bg-emerald-950/60 border-emerald-800";
    if (status === "In Progress") return "text-amber-300 bg-amber-950/60 border-amber-800";
    return "text-cyan-300 bg-cyan-950/60 border-cyan-800";
  };

  return (
    <div className="min-h-screen bg-[#080d14] text-slate-200 flex flex-col">
      {/* Top Academic Bar */}
      <header className="bg-[#0d1b33] border-b border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-teal-400 font-medium">
            COMSATS University Islamabad — Sahiwal Campus
          </div>
          <h1 className="text-base font-semibold text-white">
            Student Complaint &amp; Facility Desk
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-medium text-white">{user.name}</div>
            <div className="text-[11px] text-slate-400">Student Portal</div>
          </div>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded bg-[#142542] hover:bg-[#1c3257] border border-slate-700 text-xs text-slate-200 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-6 space-y-6">
        {/* Complaint Form */}
        <section className="bg-[#0f1724] border border-slate-800 rounded-md overflow-hidden">
          <div className="bg-[#132238] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Submit Facility Complaint</h2>
            <span className="text-[11px] text-slate-400">CUI Sahiwal</span>
          </div>

          <div className="p-5">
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

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Complaint Subject</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., CS Lab 2 workstation network drop"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Facility Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Lab / Classroom / Block (Sahiwal Campus)
                </label>
                <input
                  list="sahiwal-campus-locs"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Select or enter campus location"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
                <datalist id="sahiwal-campus-locs">
                  {SAHIWAL_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Issue Details</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue clearly"
                  className="w-full px-3 py-2 rounded bg-[#080d14] border border-slate-700 text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="md:col-span-2 flex justify-end pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-teal-600 hover:bg-teal-500 text-white text-xs font-medium transition cursor-pointer"
                >
                  Submit Complaint
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Student Complaints Table */}
        <section className="bg-[#0f1724] border border-slate-800 rounded-md overflow-hidden">
          <div className="bg-[#132238] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">My Complaints</h2>
            <span className="text-xs text-teal-400">{complaints.length} Total</span>
          </div>

          <div className="p-5 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 px-3">Subject</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Location</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Maintenance Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {complaints.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-6 text-center text-slate-400">
                      No complaints submitted yet.
                    </td>
                  </tr>
                ) : (
                  complaints.map((c) => (
                    <tr key={c._id} className="hover:bg-[#141f30]">
                      <td className="py-2.5 px-3 font-medium text-white">{c.title}</td>
                      <td className="py-2.5 px-3 text-slate-300">{c.category}</td>
                      <td className="py-2.5 px-3 text-slate-300">{c.location}</td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded border text-[11px] ${statusBadge(
                            c.status
                          )}`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-400">{c.adminRemarks || "—"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="bg-[#0b121e] border-t border-slate-800/80 px-6 py-2.5 text-[11px] text-slate-500">
        COMSATS University Islamabad, Sahiwal Campus
      </footer>
    </div>
  );
}