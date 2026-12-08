import { ForbiddenError, NotFoundError } from "../../shared/errors.js";
import type { ICourseRepository } from "../courses/courseRepository.interface.js";
import type { IModuleRepository } from "../modules/module.interface.js";
import { Lesson } from "./lesson.model.js";
import { LessonRepository } from "./lesson.repository.js";
import type { CreateLesson, UpdateLesson } from "./lesson.types.js";

export class LessonService {
  constructor(
    private readonly lessonRepository: LessonRepository,
    private readonly moduleRepository: IModuleRepository,
    private readonly courseRepository: ICourseRepository,
  ) {}

  getAllByModuleId = async (courseId: string,moduleId: string,userId: string): Promise<Lesson[]> => {
    await this.verifyModuleAccess(courseId, moduleId, userId);
    return this.lessonRepository.findAllByModuleId(moduleId);
  };

  create = async ( data: CreateLesson,courseId: string,moduleId: string,userId: string): Promise<Lesson> => {
    await this.verifyModuleAccess(courseId, moduleId, userId);
    return this.lessonRepository.insert({ ...data, moduleId });
  };

  createByModuleId = async (
    data: CreateLesson,
    moduleId: string,
    userId: string,
  ): Promise<Lesson> => {
    const module = await this.moduleRepository.findById(moduleId);
    if (!module || module.deletedAt) {
      throw new NotFoundError("Module introuvable.");
    }
    return this.create(data, module.courseId, moduleId, userId);
  };

  update = async (data: Partial<UpdateLesson>,courseId: string,moduleId: string,lessonId: string,userId: string): Promise<[number]> => {
    await this.verifyLessonAccess(courseId, moduleId, lessonId, userId);
    return this.lessonRepository.update(data, lessonId);
  };

  delete = async (courseId: string,moduleId: string,lessonId: string,userId: string): Promise<Lesson | null> => {
    await this.verifyLessonAccess(courseId, moduleId, lessonId, userId);
    return this.lessonRepository.delete(lessonId);
  };

  private verifyModuleAccess = async (courseId: string,moduleId: string,userId: string): Promise<void> => {
    const module = await this.moduleRepository.findById(moduleId);
   
    if (!module || module.deletedAt || module.courseId !== courseId) {
      throw new NotFoundError("Module introuvable.");
    }

    const course = await this.courseRepository.findById(courseId);
    if (!course || course.deletedAt) {
      throw new NotFoundError("Cours introuvable.");
    }
    if (course.teacher_id !== userId) {
      throw new ForbiddenError();
    }
  };

  private verifyLessonAccess = async (courseId: string,moduleId: string,lessonId: string,userId: string): Promise<void> => {
    await this.verifyModuleAccess(courseId, moduleId, userId);
    const lesson = await this.lessonRepository.findById(lessonId);
    if (!lesson || lesson.moduleId !== moduleId) {
      throw new NotFoundError("Leçon introuvable.");
    }
  };
}
