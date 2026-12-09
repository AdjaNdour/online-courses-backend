import type { Request, Response } from "express";
import { container } from "../../container/container.js";
import { sendSuccess } from "../../shared/api-response.js";
import type { EnrollLearnerInput } from "./interfaces/EnrollmentInput.js";

function getUserId(request: Request): string {
  return request.auth!.userId;
}

export const EnrollmentController = {
  
  async enrollment(request: Request, response: Response) {
    const enrollment = await container.enrollmentService.enrollement(
      getUserId(request),
      String(request.params.courseId),
    );
    sendSuccess(response, enrollment, 201);
  },

  async getEnrollmentsByCourseId(request: Request, response: Response) {
    const enrollments = await container.enrollmentService.getEnrollmentsByCourseId(
      String(request.params.courseId),
      getUserId(request),
      request.auth!.role,
    );
    sendSuccess(response, enrollments, 200);
  },

  async enrollLearner(request: Request, response: Response) {
    const input = request.validated?.body as EnrollLearnerInput;
    const enrollment = await container.enrollmentService.enrollLearner(
      input.learnerId,
      String(request.params.courseId),
      getUserId(request),
      request.auth!.role,
    );
    sendSuccess(response, enrollment, 201);
  },

  async enrollementsMe(request: Request, response: Response) {
    const enrollments = await container.enrollmentService.getEnrollmentsByLearnerId(
      getUserId(request),
    );
    sendSuccess(response, enrollments, 200);
  },

  async updateProgression(request: Request, response: Response) {
    const input = request.validated?.body as { completed: boolean };
    const progress = await container.enrollmentService.updateProgression(
      String(request.params.enrollmentId),
      String(request.params.lessonId),
      getUserId(request),
      input.completed,
    );
    sendSuccess(response, progress, 200);
  },
};
