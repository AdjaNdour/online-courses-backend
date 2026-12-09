import { UniqueConstraintError } from "sequelize";
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  NotFoundError,
} from "../../shared/errors.js";
import type { UserRole } from "../users/user.model.js";
import { CourseEtat } from "../courses/courseEtat.js";
import type { IEnrollmentRepository } from "./enrollmentRepository.interface.js";
import type { EnrollementInput } from "./interfaces/EnrollmentInput.js";
import { IUserRepository } from "../users/user.interface.js";
import { ICourseRepository } from "../courses/courseRepository.interface.js";

export class EnrollmentService {
  constructor(
    private readonly repoEnrollment: IEnrollmentRepository,
    private readonly repoUser: IUserRepository,
    private readonly repoCourse: ICourseRepository,
  ) {}

  enrollement = async (userId: string, courseId: string) => {
    const enroll = await this.createEnrollment(courseId, userId);
    return enroll.toSafeJSON();
  };

  enrollLearner = async (
    learnerId: string,
    courseId: string,
    userId: string,
    role: UserRole,
  ) => {
    const course = await this.requireCourse(courseId);
    if (role !== "admin" && course.teacher_id !== userId) {
      throw new ForbiddenError();
    }

    const learner = await this.repoUser.findById(learnerId);
    if (!learner || !learner.isActive) {
      throw new NotFoundError("Apprenant introuvable.");
    }
    if (learner.role !== "learner") {
      throw new BadRequestError(
        "Seul un apprenant peut être inscrit à un cours.",
      );
    }

    return this.createEnrollment(courseId, learnerId);
  };

  getEnrollmentsByCourseId = async (
    courseId: string,
    userId: string,
    role: UserRole,
  ) => {
    const course = await this.requireCourse(courseId);
    if (role !== "admin" && course.teacher_id !== userId) {
      throw new ForbiddenError();
    }
    const enrolls = await this.repoEnrollment.findAllByCourseId(courseId);
    return enrolls.map((enr) => enr.toSafeJSON());
  };

  getEnrollmentsByLearnerId = async (learnerId: string) => {
    const enrolls = await this.repoEnrollment.findAllByLearnerId(learnerId);
    return enrolls.map((enr) => ({
      ...enr.toSafeJSON(),
      course: enr.course?.toSafeJSON(),
      progresses: (enr.progresses ?? []).map((progress) =>
        progress.toSafeJSON(),
      ),
    }));
  };

  updateProgression = async (
    enrollmentId: string,
    lessonId: string,
    learnerId: string,
    completed: boolean,
  ) => {
    const enrollment = await this.repoEnrollment.findById(enrollmentId);
    if (!enrollment) {
      throw new NotFoundError("Inscription introuvable.");
    }
    if (enrollment.learnerId !== learnerId) {
      throw new ForbiddenError();
    }

    const lesson = await this.repoEnrollment.findLessonInCourse(
      lessonId,
      enrollment.courseId,
    );
    if (!lesson) {
      throw new NotFoundError("Leçon introuvable dans ce cours.");
    }

    return this.repoEnrollment.saveProgress(enrollmentId, lessonId, completed);
  };

  private createEnrollment = async (courseId: string, learnerId: string) => {
    const course = await this.requireCourse(courseId);

    if (course.status !== CourseEtat.PUBLISHED) {
      throw new BadRequestError("Ce cours n’est pas ouvert aux inscriptions.");
    }

    const existingEnrollment = await this.repoEnrollment.findByCourseAndLearner(
      courseId,
      learnerId,
    );
    if (existingEnrollment) {
      throw new ConflictError("Cet apprenant est déjà inscrit à ce cours.");
    }

    const enrollment: EnrollementInput = { courseId, learnerId };
    try {
      return await this.repoEnrollment.enroll(enrollment);
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictError("Cet apprenant est déjà inscrit à ce cours.");
      }
      throw error;
    }
  };

  private requireCourse = async (courseId: string) => {
    const course = await this.repoCourse.findById(courseId);
    if (!course) {
      throw new NotFoundError("Cours introuvable.");
    }
    return course;
  };
}
