import { z } from "zod";

import { normalizeText } from "./normalize.js";

export const groupSchema = z.object({
  groupTitle: z
    .string()
    .trim()
    .min(1, " ")
    .max(20, "Group name must be at most 20 characters"),
});

export const createGroupSchema = (
  groups = [],
  currentGroupId = null,
  t = null,
) =>
  z.object({
    groupTitle: z
      .string()
      .trim()
      .min(1, " ")
      .max(
        20,
        t ? t("validation.groupMax") : "Group name must be at most 20 characters",
      )
      .refine(
        (value) =>
          !groups.some(
            (group) =>
              String(group.id) !== String(currentGroupId) &&
              normalizeText(group.title) === normalizeText(value),
          ),
        { message: "" },
      ),
  });
