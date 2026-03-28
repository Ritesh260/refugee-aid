import React from "react";
import { FilePlus, Clock, CheckCircle, AlertCircle, LogOut } from "lucide-react";

const UserDashboard = () => {
  const requests = [
    { id: 1, type: "Medical", status: "Pending" },
    { id: 2, type: "Food & Shelter", status: "Approved" },
    { id: 3, type: "Education", status: "Completed" },
  ];

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-10 text-center">
          Refugee<span className="text-yellow-300">Aid</span>
        </h1>

        <ul className="space-y-4">
          <li className="bg-white/30 px-4 py-2 rounded-lg">My Requests</li>
          <li className="hover:bg-white/20 px-4 py-2 rounded-lg cursor-pointer">
            Profile
          </li>
        </ul>

        <button className="mt-10 w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 py-2 rounded-lg transition">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <div className="bg-white shadow rounded-xl px-6 py-4 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            My Aid Requests
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((req) => (
            <div
              key={req.id}
              className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-3">{req.type}</h3>

              <StatusBadge status={req.status} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const styles =
    status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : status === "Approved"
      ? "bg-blue-100 text-blue-700"
      : "bg-green-100 text-green-700";

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${styles}`}>
      {status}
    </span>
  );
};

export default UserDashboard;