export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export interface Task {
  id: number;
  title: string;
  description: string;
  responsible: string;
  status: TaskStatus;
  createdAt: string;
}

export type CreateTaskRequest = Pick<
  Task,
  "title" | "description" | "responsible"
>;

export type UpdatedTaskRequest = CreateTaskRequest;
