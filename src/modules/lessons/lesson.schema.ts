import { z } from "zod";

export const lessonParamsSchema = z.object({
  courseId: z.string().uuid(),
  moduleId: z.string().uuid(),
});

export const lessonModuleParamsSchema = z.object({
  moduleId: z.string().uuid(),
});

export const lessonIdParamsSchema = lessonParamsSchema.extend({
  lessonId: z.string().uuid(),
});

export const createLessonSchema = z.object({
  title: z.string().trim().min(2).max(200),
  content: z.string().trim().nullable().optional(),
});

export const updateLessonSchema = z.object({
  title: z.string().trim().min(2).max(200).optional(),
  content: z.string().trim().nullable().optional(),
});