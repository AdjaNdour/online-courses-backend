import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/authenticate.js";
import { validateBody, validateParams } from "../../middlewares/validate.js";
import { asyncHandler } from "../../shared/async-handler.js";
import { EnrollmentController } from "./enrollment.controller.js";
import {
  courseIdParamsSchema,
  enrollLearnerSchema,
  enrollmentProgressParamsSchema,
  updateProgressSchema,
} from "./enrollment.schema.js";

export const enrollmentRoute = Router();

enrollmentRoute.post(
  "/courses/:courseId/enroll",
  authenticate,
  authorize("learner"),
  validateParams(courseIdParamsSchema),
  asyncHandler(EnrollmentController.enrollment),
);

enrollmentRoute.get(
  "/courses/:courseId/enrollments",
  authenticate,
  authorize("admin", "teacher"),
  validateParams(courseIdParamsSchema),
  asyncHandler(EnrollmentController.getEnrollmentsByCourseId),
);

enrollmentRoute.post(
  "/courses/:courseId/enrollments",
  authenticate,
  authorize("admin", "teacher"),
  validateParams(courseIdParamsSchema),
  validateBody(enrollLearnerSchema),
  asyncHandler(EnrollmentController.enrollLearner),
);

enrollmentRoute.get(
  "/enrollments/me",
  authenticate,
  authorize("learner"),
  asyncHandler(EnrollmentController.enrollementsMe),
);

enrollmentRoute.put(
  "/enrollments/:enrollmentId/lessons/:lessonId/progress",
  authenticate,
  authorize("learner"),
  validateParams(enrollmentProgressParamsSchema),
  validateBody(updateProgressSchema),
  asyncHandler(EnrollmentController.updateProgression),
);
