import {
  BadRequestError,
  ForbiddenError,
  NotFoundError,
} from "../../shared/errors.js";
import { ICourseRepository } from "./courseRepository.interface.js";
import { CourseEtat } from "./courseEtat.js";
import { CourseCategory } from "./courseCategory.js";
import { inputCourse, queryListeCourse } from "./interfaces/course.js";
import type { Course } from "./course.model.js";
import type { UserRole } from "../users/user.model.js";

export class CourseService {
  constructor(private readonly repoCourse: ICourseRepository) {}

  getAllCoursesByTeacherId = async (id: string, input: queryListeCourse) => {
    const mesCours = await this.repoCourse.findAllCoursesByTeacherId(id, input);
    return mesCours.map((cours) => cours.toSafeJSON());
  };

  getDashboardSummary = async (userId: string, role: UserRole) =>
    this.repoCourse.getDashboardSummary(userId, role);

  getAllCourses = async (input: queryListeCourse) => {
    const mesCours = await this.repoCourse.findAllCourses(input);

    return {
      courses: mesCours.courses.map((cours) => {
        return { ...cours.toSafeJSON(), teacher: cours.user!.toSafeJSON() };
      }),
      pagination: {
        count: mesCours.count,
        page: input.page,
        per_page: input.per_page,
        total_page: Math.ceil(Number(mesCours.count) / input.per_page),
      },
    };
  };

  getById = async (id: string) => {
    const cours = await this.repoCourse.findById(id);
    if (!cours) {
      throw new NotFoundError("Cours introuvable.");
    }
    return cours.toSafeJSON();
  };

  save = async (data: inputCourse, userId: string) => {
    const course = {
      title: data.title,
      description: data.description,
      photo: data.photo,
      category: data.category ?? CourseCategory.OTHERS,
      status: CourseEtat.DRAFT,
      teacher_id: userId,
    };
    const cours = await this.repoCourse.insert(course);
    return cours.toSafeJSON();
  };

  update = async (
    data: Partial<inputCourse>,
    idCours: string,
    userId: string,
  ): Promise<[number]> => {
    const cours = await this.repoCourse.findById(idCours);

    if (!cours) {
      throw new NotFoundError("not found ! cours introuvable");
    }

    if (userId !== cours.teacher_id) {
      throw new ForbiddenError();
    }

    return await this.repoCourse.update(data, idCours);
  };

  delete = async (id: string, userId: string) => {
    const cours = await this.verifierCourse(id, userId);
    if (cours.status !== CourseEtat.DRAFT) {
      throw new BadRequestError("Seul un brouillon peut être supprimé.");
    }
    const deletedCourse = await this.repoCourse.delete(id);
    if (!deletedCourse) {
      throw new NotFoundError("Cours introuvable.");
    }
    return deletedCourse.toSafeJSON();
  };

  changeEtat = async (
    idCourse: string,
    etat: CourseEtat,
    userId: string,
  ): Promise<number> => {
    await this.verifierCourse(idCourse, userId);
    const [resultat] = await this.repoCourse.updateEtat(idCourse, etat);
    return resultat;
  };

  verifierCourse = async (idCours: string, userId: string): Promise<Course> => {
    const cours = await this.repoCourse.findById(idCours);

    if (!cours) {
      throw new NotFoundError("not found ! cours introuvable");
    }

    if (userId !== cours.teacher_id) {
      throw new ForbiddenError();
    }
    return cours;
  };
}
