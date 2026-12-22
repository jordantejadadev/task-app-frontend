import api from "./api";
import type {
  CreateTaskRequest,
  Task,
  TaskStatus,
  UpdateTaskRequest,
} from "../types/task";

export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<Task[]>("/api/tasks");
  return response.data;
};

export const createTask = async (task: CreateTaskRequest): Promise<Task> => {
  const response = await api.post<Task>("/api/tasks", task);
  return response.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/api/tasks/${id}`);
};

export const updateTask = async (
  id: number,
  task: UpdateTaskRequest,
): Promise<Task> => {
  const response = await api.put<Task>(`/api/tasks/${id}`, task);
  return response.data;
};

export const updateTaskStatus = async (
  id: number,
  status: TaskStatus,
): Promise<Task> => {
  const response = await api.patch<Task>(`/api/tasks/${id}/status`, null, {
    params: { status },
  });

  return response.data;
};
