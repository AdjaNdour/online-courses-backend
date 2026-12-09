import { Request, Response } from "express";
import { container } from "../../container/container.js";
import { sendSuccess } from "../../shared/api-response.js";
import { inputCourse, queryListeCourse } from "./interfaces/course.js";
import { CourseEtat } from "./courseEtat.js";
import { UserService } from "../users/user.service.js";
import { CourseRepository } from "./course.repository.js";

function getUserId(request: Request): string {
  return request.auth!.userId;
}
const hdbbhd: CourseRepository = new CourseRepository();

const userService: UserService = new UserService();
export const CourseController = {

  async getAllCourses(request: Request, response: Response) {
    const query = request.validated?.query as queryListeCourse;

    const data = await container.courseService.getAllCourses({
      page: query.page,
      per_page: query.per_page,
      ...(query.search ? { search: query.search } : {}),
    });

    sendSuccess(response, data, 200, {
      page: data.pagination.page,
      per_page: data.pagination.per_page,
      total: data.pagination.count,
      total_page: data.pagination.total_page,
    });
  },

  async getAllCoursesByTeacherId(request: Request, response: Response) {
    const query = request.validated?.query as queryListeCourse;
    const courses = await container.courseService.getAllCoursesByTeacherId(
      getUserId(request),
      {
        page: query.page,
        per_page: query.per_page,
        ...(query.search ? { search: query.search } : {}),
        ...(query.ordre ? { ordre: query.ordre } : {}),
      },
    );
    sendSuccess(response, courses, 200);
  },

  async getDashboardSummary(request: Request, response: Response) {
    const summary = await container.courseService.getDashboardSummary(
      getUserId(request),
      request.auth!.role,
    );
    sendSuccess(response, summary, 200);
  },

  async create(request: Request, response: Response) {
    const input = request.validated?.body as inputCourse;
    const courses = await container.courseService.save(
      input,
      getUserId(request),
    );
    sendSuccess(response, courses, 200);
  },

  async getById(request: Request, response: Response) {
    const {id} = request.validated?.params as { id : string};
    const course = await container.courseService.getById(id);
    sendSuccess(response, course, 200);
  },

  async update(request: Request, response: Response) {
    const id = String(request.params.id);
    const data = request.validated?.body as inputCourse;
    const courses = await container.courseService.update(
      data,
      id,
      getUserId(request),
    );
    sendSuccess(response, courses, 200);
  },

  async delete(request: Request, response: Response) {
    const { id } = request.validated?.params as { id: string };
    const courses = await container.courseService.delete(
      id,
      getUserId(request),
    );
    sendSuccess(response, courses, 200);
  },

  async publishCourse(request: Request, response: Response) {
    const { id } = request.validated?.params as { id: string };
    const courses = await container.courseService.changeEtat(
      id,
      CourseEtat.PUBLISHED,
      getUserId(request),
    );
    sendSuccess(response, courses, 200);
  },

  async moi(request: Request, response: Response) {
    const courses = await hdbbhd.getAllCourseWithTeacherAndEnrollments();
    sendSuccess(response, courses, 200);
  },
};
