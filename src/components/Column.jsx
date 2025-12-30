import TaskCard from "./TaskCard.jsx";

function Column({
  title,
  status,
  tasks,
  allStatuses,
  onMoveTask,
  onDeleteTask,
  onToggleSubtask,
}) {
  function handleDrop(e) {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("taskId"));
    if (!id) return;
    onMoveTask(id, status);
  }

  return (
    <div className="column">
      <div className="column-header">
        <span className="column-title">{title}</span>
        <span className="column-count">{tasks.length}</span>
      </div>
      <div
        className="column-body"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {tasks.length === 0 && (
          <span style={{ fontSize: 12, color: "#6b7280" }}>
            Drop tasks here.
          </span>
        )}
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            status={status}
            allStatuses={allStatuses}
            onMoveTask={onMoveTask}
            onDeleteTask={onDeleteTask}
            onToggleSubtask={onToggleSubtask}
          />
        ))}
      </div>
    </div>
  );
}

export default Column;
