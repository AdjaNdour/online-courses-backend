import { ICourseRepository } from "../modules/courses/courseRepository.interface.js";
import { CourseRepository } from "../modules/courses/course.repository.js";
import { CourseService } from "../modules/courses/course.service.js";
import { IModuleRepository } from "../modules/modules/module.interface.js";
import { ModuleRepository } from "../modules/modules/module.repository.js";
import { ModuleService } from "../modules/modules/module.service.js";
import { LessonRepository } from "../modules/lessons/lesson.repository.js";
import { LessonService } from "../modules/lessons/lesson.service.js";

const ICourseRepo: ICourseRepository = new CourseRepository();
const IModuleRepo: IModuleRepository = new ModuleRepository();
const lessonRepo = new LessonRepository();

export const container = {
  courseService: new CourseService(ICourseRepo),
  moduleService: new ModuleService(IModuleRepo, ICourseRepo),
  lessonService: new LessonService(lessonRepo, IModuleRepo, ICourseRepo),
};
