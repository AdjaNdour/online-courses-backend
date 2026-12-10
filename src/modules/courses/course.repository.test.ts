import { afterEach, describe, expect, it, vi } from "vitest";
import { Enrollment } from "../enrollment/enrollment.model.js";
import { LiveSession } from "../lives/live-session.model.js";
import { Course } from "./course.model.js";
import { CourseRepository } from "./course.repository.js";

afterEach(() => vi.restoreAllMocks());

describe("CourseRepository.getDashboardSummary", () => {
  it("counts unique learners using the mapped database column", async () => {
    vi.spyOn(Course, "count")
      .mockResolvedValueOnce(4)
      .mockResolvedValueOnce(3)
      .mockResolvedValueOnce(1);
    const enrollmentCount = vi
      .spyOn(Enrollment, "count")
      .mockResolvedValueOnce(5)
      .mockResolvedValueOnce(7);
    vi.spyOn(LiveSession, "count")
      .mockResolvedValueOnce(2)
      .mockResolvedValueOnce(1);

    const summary = await new CourseRepository().getDashboardSummary(
      "teacher-id",
      "teacher",
    );

    expect(enrollmentCount).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ distinct: true, col: "learner_id" }),
    );
    expect(summary).toEqual({
      totalCourses: 4,
      publishedCourses: 3,
      draftCourses: 1,
      totalStudents: 5,
      totalEnrollments: 7,
      totalLives: 2,
      upcomingLives: 1,
    });
  });
});
