import { ICourseRepository } from "../modules/courses/courseRepository.interface.js";
import { CourseRepository } from "../modules/courses/course.repository.js";
import { CourseService } from "../modules/courses/course.service.js";
import { IModuleRepository } from "../modules/modules/module.interface.js";
import { ModuleRepository } from "../modules/modules/module.repository.js";
import { ModuleService } from "../modules/modules/module.service.js";
import { LessonRepository } from "../modules/lessons/lesson.repository.js";
import { LessonService } from "../modules/lessons/lesson.service.js";
import { IEnrollmentRepository } from "../modules/enrollment/enrollmentRepository.interface.js";
import { EnrollmentRepository } from "../modules/enrollment/enrollment.repository.js";
import { EnrollmentService } from "../modules/enrollment/enrollment.service.js";
import { IUserRepository } from "../modules/users/user.interface.js";
import { UserRepository } from "../modules/users/user.repository.js";
import { LiveRepository } from "../modules/lives/live.repository.js";
import { LiveService } from "../modules/lives/live.service.js";
import { LiveKitService } from "../modules/lives/livekit.service.js";

const ICourseRepo:ICourseRepository = new CourseRepository();
const IModuleRepo:IModuleRepository = new ModuleRepository();
const IEnrollmentRepo:IEnrollmentRepository = new EnrollmentRepository();
const IUserRepo:IUserRepository = new UserRepository();
const lessonRepo = new LessonRepository();
const liveRepo = new LiveRepository();

export const container = {
  courseService: new CourseService(ICourseRepo),
  moduleService: new ModuleService(IModuleRepo,ICourseRepo),
  lessonService: new LessonService(lessonRepo,IModuleRepo,ICourseRepo),
  enrollmentService: new EnrollmentService(IEnrollmentRepo,IUserRepo,ICourseRepo),
  liveService: new LiveService(
    liveRepo,
    ICourseRepo,
    new LiveKitService(),
    IEnrollmentRepo,
    IUserRepo,
  ),
};