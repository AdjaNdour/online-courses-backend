import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/authenticate.js";
import { validateBody, validateParams } from "../../middlewares/validate.js";
import { asyncHandler } from "../../shared/async-handler.js";
import { LessonController } from "./lesson.controller.js";
import {createLessonSchema,lessonIdParamsSchema,lessonParamsSchema,updateLessonSchema,
} from "./lesson.schema.js";

export const lessonRoute = Router();

lessonRoute.post("/courses/:courseId/modules/:moduleId/lessons",authenticate,authorize("teacher"),validateParams(lessonParamsSchema),validateBody(createLessonSchema),asyncHandler(LessonController.create),);
lessonRoute.get("/courses/:courseId/modules/:moduleId/lessons",authenticate,authorize("teacher"),validateParams(lessonParamsSchema),asyncHandler(LessonController.getAllByModuleId),);
lessonRoute.patch("/courses/:courseId/modules/:moduleId/lessons/:lessonId",authenticate,authorize("teacher"),validateParams(lessonIdParamsSchema),validateBody(updateLessonSchema),asyncHandler(LessonController.update),);
lessonRoute.delete("/courses/:courseId/modules/:moduleId/lessons/:lessonId",authenticate,authorize("teacher"),validateParams(lessonIdParamsSchema),asyncHandler(LessonController.delete),);