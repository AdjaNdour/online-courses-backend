import { ForbiddenError, NotFoundError } from "../../shared/errors.js";

import { IModuleRepository } from "./module.interface.js";
import { Module } from "./module.model.js";
import { ICourseRepository } from "../courses/courseRepository.interface.js";
import {
  inputModule,
  listeModuleQuery,
  updateModule,
} from "./interfaces/module.js";

export class ModuleService {
  constructor(
    private readonly repoModule: IModuleRepository,
    private readonly repoCourse: ICourseRepository,
  ) {}

  getAllModulesByCourseId = async (
    courseid: string,
    userId: string,
    input: listeModuleQuery,
  ) => {
    await this.verifyCourseAccess(courseid, userId);
    return await this.repoModule.findAllModulesByCourseId(courseid, input);
  };

  getById = async (
    courseId: string,
    moduleId: string,
    userId: string,
  ): Promise<Module> => {
    return this.verifyModuleAccess(courseId, moduleId, userId);
  };

  save = async (data: inputModule, courseId: string, userId: string) => {
    await this.verifyCourseAccess(courseId, userId);

    const module = {
      title: data.title,
      description: data.description,
      courseId,
    };

    return await this.repoModule.insert(module);
  };

  update = async (
    data: Partial<updateModule>,
    courseId: string,
    moduleId: string,
    userId: string,
  ): Promise<[number]> => {
    await this.verifyModuleAccess(courseId, moduleId, userId);
    return await this.repoModule.update(data, moduleId);
  };

  delete = async (
    courseId: string,
    moduleId: string,
    userId: string,
  ): Promise<Module | null> => {
    await this.verifyModuleAccess(courseId, moduleId, userId);
    return await this.repoModule.delete(moduleId);
  };

  private verifyCourseAccess = async (
    courseId: string,
    userId: string,
  ): Promise<void> => {
    const cours = await this.repoCourse.findById(courseId);
    if (!cours) {
      throw new NotFoundError("Cours introuvable.");
    }
    if (userId !== cours.teacher_id) {
      throw new ForbiddenError();
    }
  };

  private verifyModuleAccess = async (
    courseId: string,
    moduleId: string,
    userId: string,
  ): Promise<Module> => {
    const module = await this.repoModule.findById(moduleId);
    if (!module) {
      throw new NotFoundError("Module introuvable.");
    }

    if (module.courseId !== courseId) {
      throw new NotFoundError("Module introuvable.");
    }

    await this.verifyCourseAccess(courseId, userId);
    return module;
  };
}
