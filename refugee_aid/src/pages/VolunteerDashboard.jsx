import React, { useEffect, useState } from "react";
import { HandHeart, CheckCircle, LogOut } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const VolunteerDashboard = () => {

  const [tasks, setTasks] = useState([]);
const navigate = useNavigate();
 useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
  } else {
    fetchTasks();
  }
}, []);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/volunteer/my-tasks",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      setTasks(data);

    } catch (error) {
      console.log(error);
    }
  };
  const acceptTask = async (taskId) => {
  try {

    await axios.put(
      `http://localhost:5000/api/volunteer/accept/${taskId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    alert("Task accepted ✅");

    fetchTasks(); // 🔥 refresh

  } catch (error) {
    console.log(error);
  }
};
const logoutHandler = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");

  if (confirmLogout) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  }
};

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-10 text-center">
          Refugee<span className="text-yellow-300">Aid</span>
        </h1>

        <ul className="space-y-4">
          <li className="bg-white/30 px-4 py-2 rounded-lg">
            Available Tasks
          </li>
          <li className="hover:bg-white/20 px-4 py-2 rounded-lg cursor-pointer">
            Completed Tasks
          </li>
        </ul>

       <button
  onClick={logoutHandler}
  className="mt-10 w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 py-2 rounded-lg transition"
>
  <LogOut size={18} /> Logout
</button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <div className="bg-white shadow rounded-xl px-6 py-4 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Volunteer Tasks
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tasks.length === 0 ? (
            <p>No tasks assigned</p>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-2">
                  {task.helpType} Assistance
                </h3>

                <p className="text-gray-600 mb-3">
                  Refugee: {task.refugeeName || "N/A"}
                </p>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    task.status === "Available"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {task.status}
                </span>

               {task.status !== "in-progress" && (
  <button
    onClick={() => acceptTask(task._id)}
    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition"
  >
    Accept Task
  </button>
)}
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default VolunteerDashboard;