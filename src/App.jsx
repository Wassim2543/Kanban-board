import { useEffect, useMemo, useState } from "react";
import { MouseParallax } from "react-just-parallax";
import TaskForm from "./components/TaskForm.jsx";
import Column from "./components/Column.jsx";

const STORAGE_KEY = "kanban-tasks-v1";

const INITIAL_TASKS = [
  {
    id: 1,
    title: "Login view form",
    description: "Design and implement login UI.",
    status: "todo",
    category: "Enhancement",
    priority: "high",
    dueDate: "2025-12-20",
    subtasks: [
      { id: 11, label: "Email field", done: false },
      { id: 12, label: "Password field", done: true },
    ],
  },
  {
    id: 2,
    title: "Landing Page hero block",
    description: "Hero section with illustration + CTA.",
    status: "in-progress",
    category: "Design",
    priority: "medium",
    dueDate: "2025-12-18",
    subtasks: [{ id: 21, label: "Text copy", done: true }],
  },
  {
    id: 3,
    title: "Registration view form",
    description: "Validation, error states, success toast.",
    status: "done",
    category: "Enhancement",
    priority: "medium",
    dueDate: "2025-12-10",
    subtasks: [],
  },
];

const COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done ✔" },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [theme, setTheme] = useState("dark");
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  const filteredTasks = useMemo(() => {
    const q = search.toLowerCase();
    return tasks.filter((t) => {
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      const matchesPriority =
        filterPriority === "all" || t.priority === filterPriority;
      return matchesSearch && matchesPriority;
    });
  }, [tasks, search, filterPriority]);

  const doneCount = tasks.filter((t) => t.status === "done").length;

  function pushActivity(message) {
    const entry = {
      id: Date.now(),
      message,
      at: new Date().toLocaleTimeString(),
    };
    setActivity((prev) => [entry, ...prev].slice(0, 10));
  }

  function handleAddTask({
    title,
    description,
    category,
    priority,
    dueDate,
    subtasks,
  }) {
    const newTask = {
      id: Date.now(),
      title,
      description,
      status: "todo",
      category,
      priority,
      dueDate,
      subtasks,
    };
    setTasks((prev) => [...prev, newTask]);
    pushActivity(`Created "${title}" in To Do`);
  }

  function handleMoveTask(id, newStatus) {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task || task.status === newStatus) return prev;
      const updated = prev.map((t) =>
        t.id === id ? { ...t, status: newStatus } : t
      );
      pushActivity(`Moved "${task.title}" from ${task.status} → ${newStatus}`);
      return updated;
    });
  }

  function handleDeleteTask(id) {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;
      pushActivity(`Deleted "${task.title}" from ${task.status}`);
      return prev.filter((t) => t.id !== id);
    });
  }

  function handleToggleSubtask(taskId, subId) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id !== taskId
          ? t
          : {
              ...t,
              subtasks: (t.subtasks || []).map((s) =>
                s.id === subId ? { ...s, done: !s.done } : s
              ),
            }
      )
    );
  }

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-title-wrap">
          <h1 className="app-title">Kanban Board</h1>
          <p className="app-subtitle">
            Advanced Lab7 board with drag &amp; drop, priorities and effects.
          </p>
          <span className="app-badge">React + Vite · Single Page</span>
        </div>

        <div className="app-controls">
          <input
            className="app-search-input"
            placeholder="Search tasks…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="filter-select"
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
          >
            <option value="all">All priorities</option>
            <option value="low">Low only</option>
            <option value="medium">Medium only</option>
            <option value="high">High only</option>
          </select>
          <button className="btn-primary" type="button" onClick={toggleTheme}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </header>

      <TaskForm onAddTask={handleAddTask} />

      <section className="board-wrapper">
        <div className="board-summary">
          {tasks.length} total tasks · {doneCount} completed
        </div>

        <MouseParallax strength={0.12}>
          <div className="board-columns">
            {COLUMNS.map((col) => (
              <Column
                key={col.id}
                title={col.title}
                status={col.id}
                tasks={filteredTasks.filter((t) => t.status === col.id)}
                allStatuses={COLUMNS.map((c) => c.id)}
                onMoveTask={handleMoveTask}
                onDeleteTask={handleDeleteTask}
                onToggleSubtask={handleToggleSubtask}
              />
            ))}
          </div>
        </MouseParallax>
      </section>

      <section style={{ marginTop: 16 }}>
        <h3 style={{ fontSize: 13, marginBottom: 6 }}>Activity</h3>
        {activity.length === 0 && (
          <p style={{ fontSize: 12, color: "#9ca3af" }}>No activity yet.</p>
        )}
        <ul
          style={{
            fontSize: 12,
            color: "#e5e7eb",
            listStyle: "none",
            paddingLeft: 0,
          }}
        >
          {activity.map((a) => (
            <li key={a.id}>
              [{a.at}] {a.message}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
