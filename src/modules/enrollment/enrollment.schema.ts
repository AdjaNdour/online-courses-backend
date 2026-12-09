import { z } from "zod";

export const courseIdParamsSchema = z.object({
  courseId: z.string().uuid(),
});

export const enrollmentProgressParamsSchema = z.object({
  enrollmentId: z.string().uuid(),
  lessonId: z.string().uuid(),
});

export const enrollLearnerSchema = z.object({
  learnerId: z.string().uuid(),
});

export const updateProgressSchema = z.object({
  completed: z.boolean(),
});
