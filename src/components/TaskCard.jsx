const CATEGORY_COLORS = {
  Enhancement: "#22c55e",
  Bug: "#ef4444",
  DevOps: "#6366f1",
  Docs: "#f97316",
  Design: "#eab308",
};

function TaskCard({
  task,
  status,
  allStatuses,
  onMoveTask,
  onDeleteTask,
  onToggleSubtask,
}) {
  const color = CATEGORY_COLORS[task.category] || "#9ca3af";
  const currentIndex = allStatuses.indexOf(status);
  const canMoveLeft = currentIndex > 0;
  const canMoveRight = currentIndex < allStatuses.length - 1;

  const isOverdue =
    task.dueDate && new Date(task.dueDate) < new Date() && status !== "done";

  function handleMoveLeft() {
    if (canMoveLeft) {
      onMoveTask(task.id, allStatuses[currentIndex - 1]);
    }
  }

  function handleMoveRight() {
    if (canMoveRight) {
      onMoveTask(task.id, allStatuses[currentIndex + 1]);
    }
  }

  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => e.dataTransfer.setData("taskId", String(task.id))}
    >
      <div className="task-title-row">
        <span className="task-title">{task.title}</span>
        <span
          className="category-pill"
          style={{ borderColor: color, color: color }}
        >
          {task.category}
        </span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span
          className={`priority-pill priority-${task.priority || "medium"}`}
        >
          {task.priority || "medium"}
        </span>
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? "overdue" : ""}`}>
            {task.dueDate}
          </span>
        )}
      </div>

      {task.subtasks && task.subtasks.length > 0 && (
        <ul className="subtasks-list">
          {task.subtasks.map((st) => (
            <li key={st.id}>
              <label>
                <input
                  type="checkbox"
                  checked={st.done}
                  onChange={() => onToggleSubtask(task.id, st.id)}
                  style={{ width: 11, height: 11 }}
                />
                <span
                  style={{
                    textDecoration: st.done ? "line-through" : "none",
                  }}
                >
                  {st.label}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="task-actions">
        {canMoveLeft && (
          <button className="btn-ghost" type="button" onClick={handleMoveLeft}>
            ←
          </button>
        )}
        {canMoveRight && (
          <button className="btn-ghost" type="button" onClick={handleMoveRight}>
            →
          </button>
        )}
        <button
          className="btn-ghost"
          type="button"
          onClick={() => onDeleteTask(task.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
