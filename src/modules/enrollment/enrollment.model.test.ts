import { Sequelize } from "sequelize";
import { describe, expect, it } from "vitest";
import { Enrollment } from "./enrollment.model.js";

describe("Enrollment model", () => {
  it("provides the required enrolled_at value when creating an enrollment", () => {
    const sequelize = new Sequelize("test", "test", "test", {
      dialect: "mysql",
      logging: false,
    });
    Enrollment.initModel(sequelize);

    expect(Enrollment.rawAttributes.enrolledAt).toMatchObject({
      field: "enrolled_at",
    });
    expect(
      Enrollment.build({ courseId: "course-id", learnerId: "learner-id" })
        .enrolledAt,
    ).toBeInstanceOf(Date);
  });
});
