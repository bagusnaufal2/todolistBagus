import { useState } from "react";
import { toDateTimeLocal } from "../../utils/date";
import { validateTaskForm } from "../../utils/validators";

const emptyState = {
  title: "",
  description: "",
  priority: "medium",
  deadline: "",
};

const buildInitialState = (initialTask) => {
  if (!initialTask) return emptyState;
  return {
    title: initialTask.title || "",
    description: initialTask.description || "",
    priority: initialTask.priority || "medium",
    deadline: toDateTimeLocal(initialTask.deadline),
  };
};

export const TaskFormModal = ({
  isOpen,
  mode,
  initialTask,
  isSubmitting,
  onClose,
  onSubmit,
}) => {
  const [form, setForm] = useState(() => buildInitialState(initialTask));
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateTaskForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    await onSubmit({
      title: form.title.trim(),
      description: form.description.trim() || null,
      priority: form.priority,
      deadline: form.deadline || null,
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal-card"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <h3>{mode === "edit" ? "Edit Task" : "Tambah Task Baru"}</h3>
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Tutup
          </button>
        </header>

        <form className="task-form" onSubmit={handleSubmit}>
          <label className="form-group" htmlFor="task-title">
            <span>Judul Task *</span>
            <input
              id="task-title"
              type="text"
              value={form.title}
              onChange={(event) => handleChange("title", event.target.value)}
              placeholder="Contoh: Review PR frontend"
            />
            {errors.title ? <small className="form-error">{errors.title}</small> : null}
          </label>

          <label className="form-group" htmlFor="task-description">
            <span>Deskripsi</span>
            <textarea
              id="task-description"
              rows={4}
              value={form.description}
              onChange={(event) =>
                handleChange("description", event.target.value)
              }
              placeholder="Tambahkan detail task jika diperlukan..."
            />
            {errors.description ? (
              <small className="form-error">{errors.description}</small>
            ) : null}
          </label>

          <div className="form-row">
            <label className="form-group" htmlFor="task-priority">
              <span>Prioritas</span>
              <select
                id="task-priority"
                value={form.priority}
                onChange={(event) => handleChange("priority", event.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label className="form-group" htmlFor="task-deadline">
              <span>Deadline</span>
              <input
                id="task-deadline"
                type="datetime-local"
                value={form.deadline}
                onChange={(event) => handleChange("deadline", event.target.value)}
              />
            </label>
          </div>

          <div className="modal-actions">
            <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Menyimpan..."
                : mode === "edit"
                ? "Simpan Perubahan"
                : "Tambah Task"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
