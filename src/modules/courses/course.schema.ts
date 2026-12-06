import { optional, z } from "zod";
import { CourseEtat } from "./courseEtat.js";
import { CourseCategory } from "./courseCategory.js";

export const courseIdParamsSchema = z.object({ id: z.string().uuid() });

export const createCourseSchema = z.object({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(1190),
  photo: z.string().url().max(2048).nullable().optional(),
  category: z.enum(CourseCategory).optional(),
  status: z.enum(CourseEtat).optional(),
});

export const updateStatusCourseSchema = z.object({
  status: z.enum(CourseEtat),
});

export const updateCourseSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().optional(),
  photo: z.string().url().max(2048).nullable().optional(),
  category: z.enum(CourseCategory).optional(),
  status: z.enum(CourseEtat).optional(),
});

export const listeCoursePaginate = z.object({
  page: z.coerce.number().int().min(1).default(1),
  per_page: z.coerce.number().int().min(1).default(10),
  search: z.string().min(1).max(20).optional(),
  ordre: z.enum(["ASC", "DESC"]).optional(),
});
