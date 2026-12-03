import { z } from "zod";

import { normalizeText } from "./normalize.js";

export const groupSchema = z.object({
  groupTitle: z
    .string()
    .trim()
    .min(1, " ")
    .max(20, "Group name must be at most 20 characters"),
});

export const createGroupSchema = (groups = []) =>
  z.object({
    groupTitle: groupSchema.shape.groupTitle.refine(
      (value) =>
        !groups.some(
          (group) => normalizeText(group.title) === normalizeText(value),
        ),
      { message: "" },
    ),
  });
