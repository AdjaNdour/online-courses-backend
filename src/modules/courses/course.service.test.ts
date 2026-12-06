import { describe, expect, it, vi } from "vitest";
import { BadRequestError } from "../../shared/errors.js";
import type { Course } from "./course.model.js";
import { CourseEtat } from "./courseEtat.js";
import type { ICourseRepository } from "./courseRepository.interface.js";
import { CourseService } from "./course.service.js";

function fakeCourse(status: CourseEtat): Course {
  return {
    id: "course-id",
    teacher_id: "teacher-id",
    status,
    toSafeJSON: () => ({ id: "course-id", status }),
  } as unknown as Course;
}

describe("CourseService.delete", () => {
  it("supprime un brouillon appartenant au professeur", async () => {
    const course = fakeCourse(CourseEtat.DRAFT);
    const repository = {
      findById: vi.fn().mockResolvedValue(course),
      delete: vi.fn().mockResolvedValue(course),
    } as unknown as ICourseRepository;
    const service = new CourseService(repository);

    await expect(service.delete(course.id, course.teacher_id)).resolves.toEqual({
      id: course.id,
      status: course.status,
    });
    expect(repository.delete).toHaveBeenCalledWith(course.id);
  });

  it("refuse de supprimer un cours publié", async () => {
    const course = fakeCourse(CourseEtat.PUBLISHED);
    const repository = {
      findById: vi.fn().mockResolvedValue(course),
      delete: vi.fn(),
    } as unknown as ICourseRepository;
    const service = new CourseService(repository);

    await expect(
      service.delete(course.id, course.teacher_id),
    ).rejects.toBeInstanceOf(BadRequestError);
    expect(repository.delete).not.toHaveBeenCalled();
  });
});

describe("CourseService.save", () => {
  it("crée toujours un brouillon, même si le payload demande une publication directe", async () => {
    const repository = {
      insert: vi.fn().mockResolvedValue(fakeCourse(CourseEtat.DRAFT)),
    } as unknown as ICourseRepository;
    const service = new CourseService(repository);

    await service.save(
      {
        title: "Cours de programmation",
        description: "Introduction",
        status: CourseEtat.PUBLISHED,
      },
      "teacher-id",
    );

    expect(repository.insert).toHaveBeenCalledWith(
      expect.objectContaining({
        status: CourseEtat.DRAFT,
        teacher_id: "teacher-id",
      }),
    );
  });
});

describe("CourseService.getDashboardSummary", () => {
  it("délègue la synthèse aux indicateurs du professeur connecté", async () => {
    const summary = {
      totalCourses: 4,
      publishedCourses: 2,
      draftCourses: 2,
      totalStudents: 9,
      totalEnrollments: 12,
      totalLives: 3,
      upcomingLives: 1,
    };
    const repository = {
      getDashboardSummary: vi.fn().mockResolvedValue(summary),
    } as unknown as ICourseRepository;
    const service = new CourseService(repository);

    await expect(
      service.getDashboardSummary("teacher-id", "teacher"),
    ).resolves.toEqual(summary);
    expect(repository.getDashboardSummary).toHaveBeenCalledWith(
      "teacher-id",
      "teacher",
    );
  });
});
