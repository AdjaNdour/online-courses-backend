import { z } from "zod";

export const courseIdParamsSchema = z.object({
  courseId: z.string().uuid(),
});

export const moduleIdParamsSchema = courseIdParamsSchema.extend({
  id: z.string().uuid(),
});

export const createModuleSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(1190),
});

export const updateModuleSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().max(1190).optional(),
});

export const listeModuleParams = z.object({
  page: z.coerce.number().int().min(1).default(1),
  per_page: z.coerce.number().int().min(1).default(2),
  search: z.string().min(1).max(20).optional(),
  ordre: z.enum(["ASC", "DESC"]).optional(),
});
