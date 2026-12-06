import { Course } from "./course.model.js";
import { CourseEtat } from "./courseEtat.js";
import { inputCourse, queryListeCourse } from "./interfaces/course.js";
import type { UserRole } from "../users/user.model.js";

export interface ICourseRepository {
  findAllCourses(input : queryListeCourse): Promise<{courses:Course[], count:Number}>;
  findAllCoursesByTeacherId(id: string,input : queryListeCourse): Promise<Course[]>;
  getDashboardSummary(userId: string, role: UserRole): Promise<{
    totalCourses: number;
    publishedCourses: number;
    draftCourses: number;
    totalStudents: number;
    totalEnrollments: number;
    totalLives: number;
    upcomingLives: number;
  }>;
  findById(id: string): Promise<Course | null>;
  insert(data: inputCourse): Promise<Course>;
  update(data: Partial<inputCourse>, id: string): Promise<[number]>;
  delete(id: string): Promise<Course | null>;
  updateEtat(courseId: string, etat: CourseEtat): Promise<[number]>;
}
