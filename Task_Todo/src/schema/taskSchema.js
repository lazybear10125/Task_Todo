import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(20, "Title must be at most 20 characters"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(50, "Description must be at most 50 characters"),
  status: z.union([z.string(), z.number()]).optional(),
});
