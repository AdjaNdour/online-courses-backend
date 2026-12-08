import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/authenticate.js";
import { CourseController } from "./course.controller.js";
import { asyncHandler } from "../../shared/async-handler.js";
import { validateBody, validateParams, validateQuery } from "../../middlewares/validate.js";
import { courseIdParamsSchema, createCourseSchema, listeCoursePaginate, updateCourseSchema } from "./course.schema.js";
import {
  courseIdParamsSchema as moduleCourseIdParamsSchema,
  createModuleSchema,
} from "../modules/module.schema.js";
import { ModuleController } from "../modules/module.controller.js";
import {
  createLessonSchema,
  lessonModuleParamsSchema,
  lessonParamsSchema,
} from "../lessons/lesson.schema.js";
import { LessonController } from "../lessons/lesson.controller.js";

export const courseRoute = Router();

courseRoute.get(
  "/myCourses",
  authenticate,
  authorize("teacher"),
  validateQuery(listeCoursePaginate),
  asyncHandler(CourseController.getAllCoursesByTeacherId),
);
courseRoute.get(
  "/dashboard/summary",
  authenticate,
  authorize("admin", "teacher"),
  asyncHandler(CourseController.getDashboardSummary),
);
courseRoute.get("/",validateQuery(listeCoursePaginate),asyncHandler(CourseController.getAllCourses));
courseRoute.get("/:id", validateParams(courseIdParamsSchema),asyncHandler(CourseController.getById));

courseRoute.post("/",authenticate,authorize("teacher"),validateBody(createCourseSchema),asyncHandler(CourseController.create));
courseRoute.patch("/:id",authenticate,authorize("teacher"),validateParams(courseIdParamsSchema), validateBody(updateCourseSchema),asyncHandler(CourseController.update));
courseRoute.delete("/:id",authenticate,authorize("teacher"),validateParams(courseIdParamsSchema),asyncHandler(CourseController.delete));
courseRoute.post("/:id/publish",authenticate,authorize("teacher"),validateParams(courseIdParamsSchema),asyncHandler(CourseController.publishCourse));

courseRoute.post("/:courseId/modules/",authenticate,authorize("teacher"),validateParams(moduleCourseIdParamsSchema),validateBody(createModuleSchema),asyncHandler(ModuleController.create),);
courseRoute.post("/:courseId/modules/:moduleId/lessons",authenticate,authorize("teacher"),validateParams(lessonParamsSchema),validateBody(createLessonSchema),asyncHandler(LessonController.create),);
courseRoute.post("/modules/:moduleId/lessons",authenticate,authorize("teacher"),validateParams(lessonModuleParamsSchema),validateBody(createLessonSchema),asyncHandler(LessonController.createByModuleId));

