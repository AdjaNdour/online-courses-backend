import { Enrollment } from "./enrollment.model.js";
import { IEnrollmentRepository } from "./enrollmentRepository.interface.js";
import { EnrollementInput } from "./interfaces/EnrollmentInput.js";
import { Course } from "../courses/course.model.js";
import { User } from "../users/user.model.js";
import { LessonProgress } from "../lessonProgress/lesson-progress.model.js";
import { Lesson } from "../lessons/lesson.model.js";
import { Module } from "../modules/module.model.js";

export class EnrollmentRepository implements IEnrollmentRepository {
  enroll(enrollment: EnrollementInput): Promise<Enrollment> {
    return Enrollment.create({ ...enrollment });
  }

  findByCourseAndLearner(courseId: string,learnerId: string): Promise<Enrollment | null> {
    return Enrollment.findOne({
      where: { courseId, learnerId, deletedAt: null },
    });
  }

  findById(enrollmentId: string): Promise<Enrollment | null> {
    return Enrollment.findOne({
      where: { id: enrollmentId, deletedAt: null },
    });
  }

  findAllByCourseId(courseId: string): Promise<Enrollment[]> {
    return Enrollment.findAll({
      where: { courseId, deletedAt: null },
      include: [
        {
          model: User,
          as: "learner",
          attributes: ["id", "name", "email", "role"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
  }

  findAllByLearnerId(learnerId: string): Promise<Enrollment[]> {
    return Enrollment.findAll({
      where: { learnerId, deletedAt: null },
      include: [
        {
          model: Course,
          as: "course",
          include: [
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
        },
        { model: LessonProgress, as: "progresses" },
      ],
      order: [["createdAt", "DESC"]],
    });
  }

  findLessonInCourse(lessonId: string,courseId: string): Promise<Lesson | null> {
    return Lesson.findOne({
      where: { id: lessonId, deletedAt: null },
      include: [
        {
          model: Module,
          as: "module",
          where: { courseId, deletedAt: null },
          required: true,
        },
      ],
    });
  }

  async saveProgress(enrollmentId: string,lessonId: string,completed: boolean): Promise<LessonProgress> {
    const progress = await LessonProgress.findOne({
      where: { enrollmentId, lessonId },
    });
    const completedAt = completed ? new Date() : null;

    if (progress) {
      await progress.update({ completed, completedAt });
      return progress;
    }

    return LessonProgress.create({
      enrollmentId,
      lessonId,
      completed,
      completedAt,
    });
  }
}
