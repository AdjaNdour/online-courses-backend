import type { Request, Response } from "express";
import { afterEach, describe, expect, it, vi } from "vitest";
import { container } from "../container/container.js";
import { CourseController } from "../modules/courses/course.controller.js";
import { CourseEtat } from "../modules/courses/courseEtat.js";

const courseId = "88c0cc75-f7bc-4e51-9854-379f04a8ca44";
const teacherId = "b490f58e-7977-49be-8e95-7c99358735b2";

function controllerRequest(): Request {
  return {
    validated: { params: { id: courseId } },
    auth: { userId: teacherId },
  } as unknown as Request;
}

function controllerResponse(): Response {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    getHeader: vi.fn().mockReturnValue("request-id"),
  } as unknown as Response;
}

afterEach(() => vi.restoreAllMocks());

describe("CourseController", () => {
  it("transmet l’identifiant validé à la suppression du brouillon", async () => {
    const removeCourse = vi
      .spyOn(container.courseService, "delete")
      .mockResolvedValue({ id: courseId } as never);

    await CourseController.delete(controllerRequest(), controllerResponse());

    expect(removeCourse).toHaveBeenCalledWith(courseId, teacherId);
  });

  it("transmet l’identifiant validé et l’état publié à la publication", async () => {
    const publishCourse = vi
      .spyOn(container.courseService, "changeEtat")
      .mockResolvedValue(1);

    await CourseController.publishCourse(
      controllerRequest(),
      controllerResponse(),
    );

    expect(publishCourse).toHaveBeenCalledWith(
      courseId,
      CourseEtat.PUBLISHED,
      teacherId,
    );
  });
});
