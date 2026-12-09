import { Enrollment } from "./enrollment.model.js";
import { EnrollementInput } from "./interfaces/EnrollmentInput.js";
import { LessonProgress } from "../lessonProgress/lesson-progress.model.js";
import { Lesson } from "../lessons/lesson.model.js";

export interface IEnrollmentRepository {
  enroll(enrollment: EnrollementInput): Promise<Enrollment>;
  findByCourseAndLearner(courseId: string,learnerId: string): Promise<Enrollment | null>;
  findById(enrollmentId: string): Promise<Enrollment | null>;
  findAllByCourseId(courseId: string): Promise<Enrollment[]>;
  findAllByLearnerId(learnerId: string): Promise<Enrollment[]>;
  findLessonInCourse(lessonId: string, courseId: string): Promise<Lesson | null>;
  saveProgress(enrollmentId: string,lessonId: string,completed: boolean): Promise<LessonProgress>;
}
