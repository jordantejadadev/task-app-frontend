import { useState } from "react";
import type { Task, UpdateTaskRequest } from "../types/task";

interface EditTaskFormProps {
  task: Task;
  onTaskUpdated: (id: number, task: UpdateTaskRequest) => Promise<boolean>;
  onCancel: () => void;
}

function EditTaskForm({ task, onTaskUpdated, onCancel }: EditTaskFormProps) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [responsible, setResponsible] = useState(task.responsible);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);

      const success = await onTaskUpdated(task.id, {
        title,
        description,
        responsible,
      });

      if (success) {
        onCancel();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-4">
      <label htmlFor="edit-title">Título</label>
      <input
        id="edit-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="w-full border p-2 rounded-lg"
        required
      />

      <label htmlFor="edit-description">Descripción</label>
      <textarea
        id="edit-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="w-full border p-2 rounded-lg"
      />

      <label htmlFor="edit-responsible">Responsable</label>
      <input
        id="edit-responsible"
        type="text"
        value={responsible}
        onChange={(event) => setResponsible(event.target.value)}
        className="w-full border p-2 rounded-lg"
        required
      />

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          {loading ? "Guardando..." : "Guardar cambios"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-300 px-4 py-2 rounded-lg"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default EditTaskForm;
