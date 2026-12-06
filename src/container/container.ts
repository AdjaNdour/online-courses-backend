import { ICourseRepository } from "../modules/courses/courseRepository.interface.js";
import { CourseRepository } from "../modules/courses/course.repository.js";
import { CourseService } from "../modules/courses/course.service.js";

const ICourseRepo: ICourseRepository = new CourseRepository();

export const container = {
  courseService: new CourseService(ICourseRepo),
};
