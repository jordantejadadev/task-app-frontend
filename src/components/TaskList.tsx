import { useState, memo } from "react";
import type { Task, TaskStatus, UpdateTaskRequest } from "../types/task";
import EditTaskForm from "./EditTaskForm";

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (id: number) => Promise<boolean>;
  onTaskUpdated: (id: number, task: UpdateTaskRequest) => Promise<boolean>;
  onTaskStatusUpdated: (id: number, status: TaskStatus) => Promise<boolean>;
}

function TaskList({
  tasks,
  onDeleteTask,
  onTaskUpdated,
  onTaskStatusUpdated,
}: TaskListProps) {
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

  return (
    <section aria-label="Lista de tareas" className="space-y-4">
      {tasks.map((task) => (
        <article key={task.id} className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-bold">{task.title}</h2>
          <p className="text-gray-600">{task.description}</p>
          <p className="text-sm mt-2">Responsable: {task.responsible}</p>
          <p className="text-sm">Estado: {task.status}</p>
          {task.status === "PENDING" && (
            <button
              type="button"
              onClick={() => onTaskStatusUpdated(task.id, "IN_PROGRESS")}
              className="bg-yellow-500 text-white px-3 py-2 rounded-lg mt-3"
            >
              Iniciar tarea
            </button>
          )}
          {task.status === "IN_PROGRESS" && (
            <button
              type="button"
              onClick={() => onTaskStatusUpdated(task.id, "COMPLETED")}
              className="bg-green-600 text-white px-3 py-2 rounded-lg mt-3"
            >
              Completar tarea
            </button>
          )}
          {task.status !== "COMPLETED" && (
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                onClick={() => setEditingTaskId(task.id)}
                className="bg-blue-600 text-white px-3 py-2 rounded-lg"
              >
                Editar
              </button>
              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3 hover:bg-red-700"
              >
                Eliminar
              </button>
            </div>
          )}
          {editingTaskId === task.id && (
            <EditTaskForm
              task={task}
              onTaskUpdated={onTaskUpdated}
              onCancel={() => setEditingTaskId(null)}
            />
          )}
        </article>
      ))}
    </section>
  );
}

export default memo(TaskList);
