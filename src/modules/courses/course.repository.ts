import { Course } from "./course.model.js";
import { ICourseRepository } from "./courseRepository.interface.js";
import { CourseEtat } from "./courseEtat.js";
import { CourseCategory } from "./courseCategory.js";
import { inputCourse, queryListeCourse } from "./interfaces/course.js";
import { Op } from "sequelize";
import { User } from "../users/user.model.js";
import { Enrollment } from "../enrollment/enrollment.model.js";
import { Module } from "../modules/module.model.js";
import { Lesson } from "../lessons/lesson.model.js";
import { LiveSession } from "../lives/live-session.model.js";
import type { UserRole } from "../users/user.model.js";

interface createCourse {
  title: string;
  description: string;
  photo?: string | null;
  category?: CourseCategory;
  status: CourseEtat;
  teacher_id: string;
}

export class CourseRepository implements ICourseRepository {
  findAllCourses = async (
    input: queryListeCourse,
  ): Promise<{ courses: Course[]; count: Number }> => {
    const courses = await Course.findAndCountAll({
      where: {
        status: CourseEtat.PUBLISHED,
        deletedAt: null,
        ...(input.search
          ? {
              [Op.or]: [
                { title: { [Op.like]: `%${input.search}%` } },
                { description: { [Op.like]: `%${input.search}%` } },
              ],
            }
          : {}),
      },
      include: [
        {
          model: User,
          as: "user",
          required: false,
        },
      ],
      limit: input.per_page,
      offset: (input.page - 1) * input.per_page,
    });
    return {
      courses: courses.rows,
      count: courses.count,
    };
  };

  findAllCoursesByTeacherId = async (
    id: string,
    input: queryListeCourse,
  ): Promise<Course[]> => {
    return await Course.findAll({
      where: {
        teacher_id: id,
        deletedAt: null,
        ...(input.search ? { title: { [Op.like]: `%${input.search}%` } } : {}),
      },
      limit: input.per_page,
      offset: (input.page - 1) * input.per_page,
      order: [["createdAt", input.ordre ? String(input.ordre) : "DESC"]],
    });
  };

  getDashboardSummary = async (userId: string, role: UserRole) => {
    const courseWhere = {
      deletedAt: null,
      ...(role === "admin" ? {} : { teacher_id: userId }),
    };
    const liveWhere = {
      deletedAt: null,
      ...(role === "admin" ? {} : { teacherId: userId }),
    };
    const enrollmentCourseInclude = () => [
      {
        model: Course,
        as: "course",
        attributes: [],
        required: true,
        where: courseWhere,
      },
    ];
    const now = new Date();
    const [
      totalCourses,
      publishedCourses,
      draftCourses,
      totalStudents,
      totalEnrollments,
      totalLives,
      upcomingLives,
    ] = await Promise.all([
      Course.count({ where: courseWhere }),
      Course.count({
        where: { ...courseWhere, status: CourseEtat.PUBLISHED },
      }),
      Course.count({ where: { ...courseWhere, status: CourseEtat.DRAFT } }),
      Enrollment.count({
        where: { deletedAt: null },
        include: enrollmentCourseInclude(),
        distinct: true,
        col: "learner_id",
      }),
      Enrollment.count({
        where: { deletedAt: null },
        include: enrollmentCourseInclude(),
      }),
      LiveSession.count({ where: liveWhere }),
      LiveSession.count({
        where: {
          ...liveWhere,
          status: "scheduled",
          scheduledAt: { [Op.gte]: now },
        },
      }),
    ]);

    return {
      totalCourses,
      publishedCourses,
      draftCourses,
      totalStudents,
      totalEnrollments,
      totalLives,
      upcomingLives,
    };
  };

  findById = async (id: string): Promise<Course | null> => {
    const cours = await Course.findOne({
      where: { id, deletedAt: null },
      include: [
        {
          model: User,
          as: "user",
          required: false,
        },
        {
          model: Module,
          as: "modules",
          where: { deletedAt: null },
          required: false,
          include: [
            {
              model: Lesson,
              as: "lessons",
              where: { deletedAt: null },
              required: false,
            },
          ],
        },
      ],
      order: [
        [{ model: Module, as: "modules" }, "position", "ASC"],
        [
          { model: Module, as: "modules" },
          { model: Lesson, as: "lessons" },
          "position",
          "ASC",
        ],
      ],
    });
    return cours;
  };

  insert = async (data: createCourse) => {
    return await Course.create(data);
  };

  update = async (
    data: Partial<inputCourse>,
    id: string,
  ): Promise<[number]> => {
    return await Course.update(data, {
      where: {
        id: id,
        deletedAt: null,
      },
    });
  };

  delete = async (id: string): Promise<Course | null> => {
    const cours = await this.findById(id);
    if (!cours || cours.status !== CourseEtat.DRAFT) {
      return null;
    }
    const [updated] = await Course.update(
      { deletedAt: new Date() },
      { where: { id, deletedAt: null, status: CourseEtat.DRAFT } },
    );
    return updated ? cours : null;
  };

  updateEtat = async (
    courseId: string,
    etat: CourseEtat,
  ): Promise<[number]> => {
    return this.update({ status: etat }, courseId);
  };

  getAllCourseWithTeacherAndEnrollments = async () => {
    // return await Course.findAll({
    //   where: {
    //     status: CourseEtat.PUBLISHED,
    //   },
    //   include: [
    //     {
    //       model: User,
    //       as: "user",
    //     },
    //     {
    //       model: Enrollment,
    //       as: "enrollments",
    //       include: [
    //         {
    //           model: User,
    //           as: "learner",
    //         },
    //       ],
    //     },
    //   ],
    // });

    return await User.findAll({
      include: [
        {
          model: Enrollment,
          as: "enrollments",
          required: true,
          include: [
            {
              model: Course,
              as: "course",
              where: { completed: true },
            },
          ],
        },
      ],
    });
  };
}
