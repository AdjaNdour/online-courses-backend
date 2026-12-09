import { describe, expect, it, vi } from "vitest";
import { BadRequestError, ConflictError } from "../../shared/errors.js";
import { CourseEtat } from "../courses/courseEtat.js";
import type { Course } from "../courses/course.model.js";
import type { ICourseRepository } from "../courses/courseRepository.interface.js";
import type { Enrollment } from "./enrollment.model.js";
import type { IEnrollmentRepository } from "./enrollmentRepository.interface.js";
import type { IUserRepository } from "../users/user.interface.js";
import { EnrollmentService } from "./enrollment.service.js";

function fakeCourse(status = CourseEtat.PUBLISHED): Course {
  return {
    id: "course-id",
    teacher_id: "teacher-id",
    status,
    toSafeJSON: () => ({ id: "course-id", status }),
  } as unknown as Course;
}

function fakeEnrollment(): Enrollment {
  return {
    id: "enrollment-id",
    courseId: "course-id",
    learnerId: "learner-id",
    toSafeJSON: () => ({
      id: "enrollment-id",
      courseId: "course-id",
      learnerId: "learner-id",
    }),
  } as unknown as Enrollment;
}

function createService(
  enrollments: Partial<IEnrollmentRepository>,
  course = fakeCourse(),
) {
  return new EnrollmentService(
    enrollments as IEnrollmentRepository,
    {} as IUserRepository,
    { findById: vi.fn().mockResolvedValue(course) } as unknown as ICourseRepository,
  );
}

describe("EnrollmentService", () => {
  it("inscrit un apprenant à un cours publié", async () => {
    const enrollment = fakeEnrollment();
    const repository = {
      findByCourseAndLearner: vi.fn().mockResolvedValue(null),
      enroll: vi.fn().mockResolvedValue(enrollment),
    };
    const service = createService(repository);

    await expect(
      service.enrollement("learner-id", "course-id"),
    ).resolves.toEqual(enrollment.toSafeJSON());
    expect(repository.enroll).toHaveBeenCalledWith({
      courseId: "course-id",
      learnerId: "learner-id",
    });
  });

  it("refuse les doublons et les cours non publiés", async () => {
    const repository = {
      findByCourseAndLearner: vi.fn().mockResolvedValue(fakeEnrollment()),
      enroll: vi.fn(),
    };
    const service = createService(repository);

    await expect(
      service.enrollement("learner-id", "course-id"),
    ).rejects.toBeInstanceOf(ConflictError);
    expect(repository.enroll).not.toHaveBeenCalled();

    const draftService = createService(
      { enroll: vi.fn() },
      fakeCourse(CourseEtat.DRAFT),
    );
    await expect(
      draftService.enrollement("learner-id", "course-id"),
    ).rejects.toBeInstanceOf(BadRequestError);
  });

  it("renvoie le cours et la progression avec les inscriptions de l’apprenant", async () => {
    const enrollment = {
      ...fakeEnrollment(),
      course: { toSafeJSON: () => ({ id: "course-id", title: "Cours" }) },
      progresses: [
        {
          toSafeJSON: () => ({ lessonId: "lesson-id", completed: true }),
        },
      ],
    } as unknown as Enrollment;
    const service = createService({
      findAllByLearnerId: vi.fn().mockResolvedValue([enrollment]),
    });

    await expect(
      service.getEnrollmentsByLearnerId("learner-id"),
    ).resolves.toMatchObject([
      {
        course: { id: "course-id", title: "Cours" },
        progresses: [{ lessonId: "lesson-id", completed: true }],
      },
    ]);
  });
});
