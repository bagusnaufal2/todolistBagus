import { formatDateTime, isDeadlineOverdue } from "../../utils/date";

const priorityLabel = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const TaskItem = ({
  task,
  isLoading,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const overdue = task.status !== "completed" && isDeadlineOverdue(task.deadline);

  return (
    <article className={`task-item ${task.status === "completed" ? "done" : ""}`}>
      <div className="task-main">
        <button
          className={`checkbox ${task.status === "completed" ? "active" : ""}`}
          onClick={() => onToggle(task.id)}
          disabled={isLoading}
          type="button"
          aria-label="Toggle status task"
        >
          {task.status === "completed" ? "✓" : ""}
        </button>

        <div>
          <h4>{task.title}</h4>
          {task.description ? <p>{task.description}</p> : null}

          <div className="task-meta">
            <span className={`pill priority-${task.priority}`}>
              {priorityLabel[task.priority]}
            </span>
            <span className={`pill ${task.status}`}>{task.status}</span>
            <span className={`pill deadline ${overdue ? "overdue" : ""}`}>
              Deadline: {formatDateTime(task.deadline)}
            </span>
          </div>
        </div>
      </div>

      <div className="task-actions">
        <button
          className="btn btn-ghost"
          onClick={() => onEdit(task)}
          disabled={isLoading}
          type="button"
        >
          Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(task.id)}
          disabled={isLoading}
          type="button"
        >
          Hapus
        </button>
      </div>
    </article>
  );
};
