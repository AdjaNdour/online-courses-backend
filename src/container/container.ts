import { ICourseRepository } from "../modules/courses/courseRepository.interface.js";
import { CourseRepository } from "../modules/courses/course.repository.js";
import { CourseService } from "../modules/courses/course.service.js";
import { IModuleRepository } from "../modules/modules/module.interface.js";
import { ModuleRepository } from "../modules/modules/module.repository.js";
import { ModuleService } from "../modules/modules/module.service.js";

const ICourseRepo: ICourseRepository = new CourseRepository();
const IModuleRepo: IModuleRepository = new ModuleRepository();

export const container = {
  courseService: new CourseService(ICourseRepo),
  moduleService: new ModuleService(IModuleRepo, ICourseRepo),
};
