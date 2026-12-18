import { z } from "zod";

import { normalizeText } from "./normalize.js";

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
  status: z
    .union([z.string(), z.number(), z.null(), z.undefined()])
    .refine(
      (value) =>
        value !== null && value !== undefined && String(value).trim() !== "",
      { message: "Please choose a status" },
    ),
});

export const createTaskSchema = (
  groups = [],
  currentTaskId = null,
  t = null,
) => {
  const titleRequired = t ? t("validation.titleRequired") : "Title is required";
  const titleMax = t
    ? t("validation.titleMax")
    : "Title must be at most 20 characters";
  const descriptionRequired = t
    ? t("validation.descriptionRequired")
    : "Description is required";
  const descriptionMax = t
    ? t("validation.descriptionMax")
    : "Description must be at most 50 characters";
  const statusRequired = t
    ? t("validation.statusRequired")
    : "Please choose a status";
  const duplicateTask = t
    ? t("validation.duplicateTask")
    : "This task title already exists";

  return z.object({
    title: z
      .string()
      .trim()
      .min(1, titleRequired)
      .max(20, titleMax)
      .refine(
        (value) =>
          !groups
            .flatMap((group) => group.tasks || [])
            .some(
              (task) =>
                String(task.id) !== String(currentTaskId) &&
                normalizeText(task.title) === normalizeText(value),
            ),
        { message: duplicateTask },
      ),
    description: z
      .string()
      .trim()
      .min(1, descriptionRequired)
      .max(50, descriptionMax),
    status: z
      .union([z.string(), z.number(), z.null(), z.undefined()])
      .refine(
        (value) =>
          value !== null && value !== undefined && String(value).trim() !== "",
        { message: statusRequired },
      ),
  });
};
