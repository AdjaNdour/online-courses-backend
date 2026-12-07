import { Request, Response } from "express";
import { container } from "../../container/container.js";
import { sendSuccess } from "../../shared/api-response.js";
import {
  inputModule,
  listeModuleQuery,
  updateModule,
} from "./interfaces/module.js";

function getUserId(request: Request): string {
  return request.auth!.userId;
}

export const ModuleController = {
  
  async create(request: Request, response: Response) {
    const courseId = String(request.params.courseId);
    const input = request.validated?.body as inputModule;
    const modules = await container.moduleService.save(
      input,
      courseId,
      getUserId(request),
    );
    sendSuccess(response, modules, 201);
  },

  async getAllModulesByCourseId(request: Request, response: Response) {
    const courseId = String(request.params.courseId);
    const query = request.validated?.query as listeModuleQuery;
    const modules = await container.moduleService.getAllModulesByCourseId(
      courseId,
      getUserId(request),
      {
        page: query.page,
        per_page: query.per_page,
        ...(query.search ? { search: query.search } : {}),
        ...(query.ordre ? { ordre: query.ordre } : {}),
      },
    );
    sendSuccess(response, modules, 200);
  },

  async getById(request: Request, response: Response) {
    const modules = await container.moduleService.getById(
      String(request.params.courseId),
      String(request.params.id),
      getUserId(request),
    );
    sendSuccess(response, modules, 200);
  },

  async update(request: Request, response: Response) {
    const modules = await container.moduleService.update(
      request.validated?.body as updateModule,
      String(request.params.courseId),
      String(request.params.id),
      getUserId(request),
    );
    sendSuccess(response, modules, 200);
  },

  async delete(request: Request, response: Response) {
    const modules = await container.moduleService.delete(
      String(request.params.courseId),
      String(request.params.id),
      getUserId(request),
    );
    sendSuccess(response, modules, 200);
  },
};
