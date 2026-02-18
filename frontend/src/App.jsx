import React, { useState, useEffect } from "react";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/tasks");
      if (!response.ok) throw new Error("Failed to fetch tasks");
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    setError("");

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTask.trim() }),
      });

      if (!response.ok) throw new Error("Failed to add task");

      const task = await response.json();
      setTasks((prev) => [...prev, task]);
      setNewTask("");
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });

      if (!response.ok) throw new Error("Failed to update task");

      const updatedTask = await response.json();
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updatedTask : t))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete task");

      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-rose-200 via-pink-100 to-amber-100">

      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 border border-amber-200">

        
        <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
          Task Manager
        </h1>

       
        {error && (
          <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
            className="flex-1 border border-rose-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
          />

          <button
            onClick={addTask}
            disabled={loading}
            className="bg-gradient-to-r from-rose-400 to-amber-400 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            Add
          </button>
        </div>

      
        <div className="mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full border border-rose-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

       
        {loading ? (
          <div className="text-center text-gray-500 py-6">
            Loading tasks...
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center text-gray-500 py-6">
            No tasks found.
          </div>
        ) : (
          <ul className="space-y-3 max-h-80 overflow-y-auto">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between border border-rose-100 bg-rose-50 px-4 py-3 rounded-xl hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 accent-rose-500"
                  />
                  <span
                    className={`${
                      task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                  >
                    {task.title}
                  </span>
                </div>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-rose-500 hover:text-rose-600 font-medium"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

       
        <div className="mt-6 text-center text-sm text-gray-500">
          Total Tasks: {tasks.length}
        </div>

      </div>
    </div>
  );
};

export default App;
