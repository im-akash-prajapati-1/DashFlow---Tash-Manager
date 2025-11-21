import React, { useContext, useEffect, useState } from 'react';
import API from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import TaskForm from '../../components/TaskForm';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState('');
  const [filters, setFilters] = useState({ status: '', priority: '' });

  const loadTasks = async () => {
    const params = { q, ...filters };
    const res = await API.get('/tasks', { params });
    setTasks(res.data);
  };

  useEffect(() => { loadTasks(); }, []);
  useEffect(() => { const t = setTimeout(loadTasks, 300); return () => clearTimeout(t); }, [q, filters]);

  const removeTask = async (id) => {
    if (!confirm('Delete?')) return;
    await API.delete(`/tasks/${id}`);
    loadTasks();
  };

  return (
    <div
      className="min-h-screen w-full p-6 pt-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/3297593/pexels-photo-3297593.jpeg')`,
      }}
    >
      <div className="bg-white/90 shadow-xl rounded-xl p-8 max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold">Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
          </div>

          <button
            onClick={logout}
            className="p-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">

            <div className="mb-6 flex flex-wrap gap-3">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tasks..."
                className="flex-1 p-2 border rounded-md shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200"
              />

              <select
                value={filters.status}
                onChange={(e) => setFilters(s => ({ ...s, status: e.target.value }))}
                className="p-2 border rounded-md shadow-sm"
              >
                <option value="">All status</option>
                <option value="todo">Todo</option>
                <option value="inprogress">In Progress</option>
                <option value="done">Done</option>
              </select>

              <select
                value={filters.priority}
                onChange={(e) => setFilters(s => ({ ...s, priority: e.target.value }))}
                className="p-2 border rounded-md shadow-sm"
              >
                <option value="">All priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="space-y-4">
              {tasks.map((t) => (
                <div
                  key={t._id}
                  className="bg-white/95 p-4 rounded-lg shadow-md border border-gray-200"
                >
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{t.title}</h3>
                      <p className="text-sm text-gray-700">{t.description}</p>
                      <p className="text-xs text-gray-500">
                        Priority: {t.priority} • Status: {t.status}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 text-right">
                      <button
                        onClick={() => removeTask(t._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>

                      <button
                        onClick={async () => {
                          await API.put(`/tasks/${t._id}`, {
                            status:
                              t.status === "todo"
                                ? "inprogress"
                                : t.status === "inprogress"
                                ? "done"
                                : "todo",
                          });
                          loadTasks();
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Toggle Status
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          <div>
            <TaskForm onSaved={loadTasks} />
          </div>
        </div>

      </div>
    </div>
  );
}
