import { useState } from "react";

const CATEGORIES = ["Enhancement", "Bug", "DevOps", "Docs", "Design"];

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [subtasksText, setSubtasksText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const subtasks = subtasksText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((label, idx) => ({
        id: Date.now() + idx,
        label,
        done: false,
      }));

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
      subtasks,
    });

    setTitle("");
    setDescription("");
    setCategory(CATEGORIES[0]);
    setPriority("medium");
    setDueDate("");
    setSubtasksText("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        placeholder="Task title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Short description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Low priority</option>
        <option value="medium">Medium priority</option>
        <option value="high">High priority</option>
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <textarea
        placeholder="Subtasks (separate with commas)"
        value={subtasksText}
        onChange={(e) => setSubtasksText(e.target.value)}
      />
      <button type="submit" className="btn-primary">
        + Add Task
      </button>
    </form>
  );
}

export default TaskForm;
