import { useCallback, useEffect, useMemo, useState } from "react";
import { getApiErrorMessage } from "../api/http";
import { taskApi } from "../api/taskApi";
import { StatCard } from "../components/dashboard/StatCard";
import { TaskFilters } from "../components/dashboard/TaskFilters";
import { TaskFormModal } from "../components/dashboard/TaskFormModal";
import { TaskItem } from "../components/dashboard/TaskItem";
import { useAuth } from "../hooks/useAuth";
import { formatDateTime } from "../utils/date";

const defaultDashboard = {
  stats: {
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    highPriorityTasks: 0,
    dueToday: 0,
    overdueTasks: 0,
    completionRate: 0,
  },
  upcomingDeadlines: [],
};

export const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [dashboard, setDashboard] = useState(defaultDashboard);
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
  });
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [editingTask, setEditingTask] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchData = useCallback(async () => {
    const normalizedFilters = {
      status: filters.status === "all" ? undefined : filters.status,
      priority: filters.priority === "all" ? undefined : filters.priority,
    };

    const [tasksData, dashboardData] = await Promise.all([
      taskApi.getTasks(normalizedFilters),
      taskApi.getDashboard(),
    ]);

    setTasks(tasksData);
    setDashboard(dashboardData);
  }, [filters.priority, filters.status]);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setErrorMessage("");
        await fetchData();
      } catch (error) {
        setErrorMessage(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [fetchData]);

  const statsCards = useMemo(
    () => [
      { label: "Total Task", value: dashboard.stats.totalTasks, tone: "neutral" },
      { label: "Selesai", value: dashboard.stats.completedTasks, tone: "success" },
      { label: "Pending", value: dashboard.stats.pendingTasks, tone: "warning" },
      { label: "High Priority", value: dashboard.stats.highPriorityTasks, tone: "danger" },
      { label: "Due Today", value: dashboard.stats.dueToday, tone: "info" },
      { label: "Completion", value: `${dashboard.stats.completionRate}%`, tone: "accent" },
    ],
    [dashboard]
  );

  const handleOpenCreate = () => {
    setModalMode("create");
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task) => {
    setModalMode("edit");
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSubmitTask = async (payload) => {
    try {
      setSubmitLoading(true);
      setErrorMessage("");

      if (modalMode === "edit" && editingTask?.id) {
        await taskApi.updateTask(editingTask.id, payload);
        setSuccessMessage("Task berhasil diperbarui.");
      } else {
        await taskApi.createTask(payload);
        setSuccessMessage("Task baru berhasil ditambahkan.");
      }

      setIsModalOpen(false);
      setEditingTask(null);
      await fetchData();
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleToggle = async (taskId) => {
    try {
      setActionLoadingId(taskId);
      setErrorMessage("");
      await taskApi.toggleTask(taskId);
      await fetchData();
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setActionLoadingId("");
    }
  };

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm("Yakin ingin menghapus task ini?");
    if (!confirmed) return;

    try {
      setActionLoadingId(taskId);
      setErrorMessage("");
      await taskApi.deleteTask(taskId);
      setSuccessMessage("Task berhasil dihapus.");
      await fetchData();
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error));
    } finally {
      setActionLoadingId("");
    }
  };

  useEffect(() => {
    if (!successMessage) return undefined;
    const timeout = setTimeout(() => setSuccessMessage(""), 2500);
    return () => clearTimeout(timeout);
  }, [successMessage]);

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="badge">Daily Planner</p>
          <h1>Halo, {user?.name || user?.email}</h1>
          <p>Jaga fokus harianmu dengan task board yang sederhana.</p>
        </div>
        <button className="btn btn-ghost" type="button" onClick={logout}>
          Logout
        </button>
      </header>

      {errorMessage ? <p className="server-error">{errorMessage}</p> : null}
      {successMessage ? <p className="server-success">{successMessage}</p> : null}

      <section className="stats-grid">
        {statsCards.map((card) => (
          <StatCard
            key={card.label}
            label={card.label}
            value={card.value}
            tone={card.tone}
          />
        ))}
      </section>

      <TaskFilters
        filters={filters}
        onChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        onCreate={handleOpenCreate}
      />

      <section className="content-grid">
        <div className="task-list-wrap">
          <h2>Daftar Task</h2>
          {loading ? (
            <p className="muted">Memuat task...</p>
          ) : tasks.length === 0 ? (
            <p className="muted">Belum ada task pada filter saat ini.</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  isLoading={actionLoadingId === task.id}
                  onToggle={handleToggle}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="upcoming-panel">
          <h2>Deadline Terdekat</h2>
          {dashboard.upcomingDeadlines.length === 0 ? (
            <p className="muted">Belum ada deadline aktif.</p>
          ) : (
            <ul>
              {dashboard.upcomingDeadlines.map((task) => (
                <li key={task.id}>
                  <div>
                    <strong>{task.title}</strong>
                    <small>{formatDateTime(task.deadline)}</small>
                  </div>
                  <span className={`pill priority-${task.priority}`}>
                    {task.priority}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>

      <TaskFormModal
        key={`${modalMode}-${editingTask?.id || "new"}-${isModalOpen ? "open" : "closed"}`}
        isOpen={isModalOpen}
        mode={modalMode}
        initialTask={editingTask}
        isSubmitting={submitLoading}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitTask}
      />
    </main>
  );
};
