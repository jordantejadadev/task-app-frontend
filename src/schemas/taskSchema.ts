import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().trim().min(1, "El título es obligatorio").max(100),
  description: z.string().max(500),
  responsible: z
    .string()
    .trim()
    .min(1, "El responsable es obligatorio")
    .max(100),
});

export type TaskFormData = z.infer<typeof taskSchema>;
