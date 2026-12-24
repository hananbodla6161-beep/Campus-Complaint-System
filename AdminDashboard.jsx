import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:5000/api";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const [complaints, setComplaints] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    byStatus: { Pending: 0, "In Progress": 0, Resolved: 0 },
    byCategory: {},
  });
  const [filterStatus, setFilterStatus] = useState("All");
  const [drafts, setDrafts] = useState({});
  const [message, setMessage] = useState("");

  const headers = { Authorization: `Bearer ${token}` };

  const loadData = async () => {
    try {
      const [listRes, sumRes] = await Promise.all([
        axios.get(`${API_URL}/complaints`, { headers }),
        axios.get(`${API_URL}/complaints/summary`, { headers }),
      ]);
      setComplaints(listRes.data);
      setSummary(sumRes.data);

      const initialDrafts = {};
      listRes.data.forEach((c) => {
        initialDrafts[c._id] = { status: c.status, adminRemarks: c.adminRemarks || "" };
      });
      setDrafts(initialDrafts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdate = async (id) => {
    setMessage("");
    try {
      await axios.patch(`${API_URL}/complaints/${id}/status`, drafts[id], { headers });
      setMessage("Complaint status and remarks updated.");
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredComplaints =
    filterStatus === "All"
      ? complaints
      : complaints.filter((c) => c.status === filterStatus);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#080d14] text-slate-200 flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-[#0d1b33] border-b border-slate-800 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs text-teal-400 font-medium">
            COMSATS University Islamabad — Sahiwal Campus
          </div>
          <h1 className="text-base font-semibold text-white">
            Campus Maintenance &amp; Summary Desk
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded bg-teal-600 hover:bg-teal-500 text-white text-xs font-medium cursor-pointer"
          >
            Print Summary
          </button>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded bg-[#142542] hover:bg-[#1c3257] border border-slate-700 text-xs text-slate-200 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-6 space-y-6">
        {message && (
          <div className="px-3.5 py-2 rounded bg-teal-950/70 border border-teal-800 text-teal-200 text-xs">
            {message}
          </div>
        )}

        {/* Summary Counters */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-[#0f1724] border border-slate-800 rounded-md p-4">
            <div className="text-[11px] text-slate-400">Total Complaints</div>
            <div className="text-2xl font-semibold text-white mt-1">{summary.total}</div>
          </div>
          <div className="bg-[#0f1724] border border-slate-800 rounded-md p-4">
            <div className="text-[11px] text-cyan-400">Pending</div>
            <div className="text-2xl font-semibold text-cyan-300 mt-1">
              {summary.byStatus.Pending}
            </div>
          </div>
          <div className="bg-[#0f1724] border border-slate-800 rounded-md p-4">
            <div className="text-[11px] text-amber-400">In Progress</div>
            <div className="text-2xl font-semibold text-amber-300 mt-1">
              {summary.byStatus["In Progress"]}
            </div>
          </div>
          <div className="bg-[#0f1724] border border-slate-800 rounded-md p-4">
            <div className="text-[11px] text-emerald-400">Resolved</div>
            <div className="text-2xl font-semibold text-emerald-300 mt-1">
              {summary.byStatus.Resolved}
            </div>
          </div>
        </section>

        {/* Category Summary */}
        <section className="bg-[#0f1724] border border-slate-800 rounded-md overflow-hidden">
          <div className="bg-[#132238] px-5 py-3 border-b border-slate-800">
            <h2 className="text-sm font-semibold text-white">
              Complaint Summary by Facility Category
            </h2>
          </div>
          <div className="p-5 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 px-3">Facility Category</th>
                  <th className="py-2 px-3">Count</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {Object.entries(summary.byCategory).map(([cat, count]) => (
                  <tr key={cat}>
                    <td className="py-2 px-3 text-slate-200">{cat}</td>
                    <td className="py-2 px-3 text-teal-400 font-semibold">{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* All Complaints Table */}
        <section className="bg-[#0f1724] border border-slate-800 rounded-md overflow-hidden">
          <div className="bg-[#132238] px-5 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-white">
              All Campus Complaints ({user.name})
            </h2>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-2.5 py-1.5 rounded bg-[#080d14] border border-slate-700 text-xs text-white"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="p-5 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 px-3">Student</th>
                  <th className="py-2.5 px-3">Subject &amp; Details</th>
                  <th className="py-2.5 px-3">Category &amp; Location</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Remarks</th>
                  <th className="py-2.5 px-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filteredComplaints.map((c) => (
                  <tr key={c._id} className="hover:bg-[#141f30]">
                    <td className="py-2.5 px-3 text-slate-200">{c.studentName}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-white">{c.title}</div>
                      <div className="text-[11px] text-slate-400">{c.description}</div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-300">
                      {c.category} — {c.location}
                    </td>
                    <td className="py-2.5 px-3">
                      <select
                        value={drafts[c._id]?.status || c.status}
                        onChange={(e) =>
                          setDrafts({
                            ...drafts,
                            [c._id]: { ...drafts[c._id], status: e.target.value },
                          })
                        }
                        className="px-2 py-1 rounded bg-[#080d14] border border-slate-700 text-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-3">
                      <input
                        type="text"
                        value={drafts[c._id]?.adminRemarks || ""}
                        onChange={(e) =>
                          setDrafts({
                            ...drafts,
                            [c._id]: { ...drafts[c._id], adminRemarks: e.target.value },
                          })
                        }
                        placeholder="Add remarks..."
                        className="w-36 px-2 py-1 rounded bg-[#080d14] border border-slate-700 text-white"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <button
                        onClick={() => handleUpdate(c._id)}
                        className="px-2.5 py-1 rounded bg-teal-600 hover:bg-teal-500 text-white font-medium cursor-pointer"
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                ))}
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