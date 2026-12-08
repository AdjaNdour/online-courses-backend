import type { Request, Response } from "express";
import { container } from "../../container/container.js";
import { sendSuccess } from "../../shared/api-response.js";
import type { CreateLesson, UpdateLesson } from "./lesson.types.js";

export const LessonController = {
  async getAllByModuleId(request: Request, response: Response) {
    const lessons = await container.lessonService.getAllByModuleId(
      String(request.params.courseId),
      String(request.params.moduleId),
      request.auth!.userId,
    );
    sendSuccess(response, lessons, 200);
  },

  async create(request: Request, response: Response) {
    const lesson = await container.lessonService.create(
      request.validated?.body as CreateLesson,
      String(request.params.courseId),
      String(request.params.moduleId),
      request.auth!.userId,
    );
    sendSuccess(response, lesson, 201);
  },

  async createByModuleId(request: Request, response: Response) {
    const lesson = await container.lessonService.createByModuleId(
      request.validated?.body as CreateLesson,
      String(request.params.moduleId),
      request.auth!.userId,
    );
    sendSuccess(response, lesson, 201);
  },

  async update(request: Request, response: Response) {
    const result = await container.lessonService.update(
      request.validated?.body as Partial<UpdateLesson>,
      String(request.params.courseId),
      String(request.params.moduleId),
      String(request.params.lessonId),
      request.auth!.userId,
    );
    sendSuccess(response, result, 200);
  },

  async delete(request: Request, response: Response) {
    const lesson = await container.lessonService.delete(
      String(request.params.courseId),
      String(request.params.moduleId),
      String(request.params.lessonId),
      request.auth!.userId,
    );
    sendSuccess(response, lesson, 200);
  },
};
