import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
  updateTaskStatus,
} from "../services/taskService";
import type {
  Task,
  CreateTaskRequest,
  UpdatedTaskRequest,
  TaskStatus,
} from "../types/task";

interface ApiErrorResponse {
  error?: string;
}

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.error || "Ocurrió un error en la solicitud";
  }
  return "Ocurrió un error inesperado";
};

function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const tasksData = await getTasks();
        setTasks(tasksData);
      } catch (error) {
        setMessage(getErrorMessage(error));
        setMessageType("error");
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  const handleTaskCreated = async (
    task: CreateTaskRequest,
  ): Promise<boolean> => {
    setMessage("");
    try {
      const newTask = await createTask(task);

      setTasks((previousTasks) => [...previousTasks, newTask]);

      setMessage("Tarea creada correctamente");
      setMessageType("success");

      return true;
    } catch (error) {
      setMessage(getErrorMessage(error));
      setMessageType("error");
      return false;
    }
  };

  const handleDeleteTask = useCallback(async (id: number): Promise<boolean> => {
    setMessage("");

    try {
      await deleteTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id),
      );

      setMessage("Tarea eliminada correctamente");
      setMessageType("success");

      return true;
    } catch (error) {
      setMessage(getErrorMessage(error));
      setMessageType("error");

      return false;
    }
  }, []);

  const handleTaskUpdated = useCallback(
    async (id: number, task: UpdatedTaskRequest): Promise<boolean> => {
      setMessage("");
      try {
        const updatedTask = await updateTask(id, task);

        setTasks((previousTasks) =>
          previousTasks.map((currentTask) =>
            currentTask.id === id ? updatedTask : currentTask,
          ),
        );

        setMessage("Tarea actualizada correctamente");
        setMessageType("success");

        return true;
      } catch (error) {
        setMessage(getErrorMessage(error));
        setMessageType("error");

        return false;
      }
    },
    [],
  );

  const handleTaskStatusUpdated = useCallback(
    async (id: number, status: TaskStatus): Promise<boolean> => {
      setMessage("");

      try {
        const updatedTask = await updateTaskStatus(id, status);

        setTasks((previousTasks) =>
          previousTasks.map((currentTask) =>
            currentTask.id === id ? updatedTask : currentTask,
          ),
        );

        setMessage("Estado de la tarea actualizado correctamente");
        setMessageType("success");

        return true;
      } catch (error) {
        setMessage(getErrorMessage(error));
        setMessageType("error");

        return false;
      }
    },
    [],
  );

  return {
    tasks,
    message,
    messageType,
    loading,
    loadError,
    handleTaskCreated,
    handleDeleteTask,
    handleTaskUpdated,
    handleTaskStatusUpdated,
  };
}

export default useTasks;
