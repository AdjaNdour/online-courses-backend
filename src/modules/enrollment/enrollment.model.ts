import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
  type Sequelize,
} from "sequelize";
import type { Course } from "../courses/course.model.js";
import type { LessonProgress } from "../lessonProgress/lesson-progress.model.js";


export class Enrollment extends Model<
  InferAttributes<Enrollment>,
  InferCreationAttributes<Enrollment>
> {
  declare id: CreationOptional<string>;

  declare courseId: string;
  declare learnerId: string;
  declare enrolledAt: CreationOptional<Date>;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt: CreationOptional<Date | null>;
  declare course?: NonAttribute<Course>;
  declare progresses?: NonAttribute<LessonProgress[]>;

  static initModel(sequelize: Sequelize): typeof Enrollment {
    Enrollment.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false,
        },

        courseId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "course_id",
        },

        learnerId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "learner_id",
        },
        enrolledAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: DataTypes.NOW,
          field: "enrolled_at",
        },

        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: "created_at",
        },

        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: "updated_at",
        },
        deletedAt: {
          type: DataTypes.DATE,
          allowNull: true,
          defaultValue: null,
          field: "deleted_at",
        },
      },
      {
        sequelize,
        tableName: "enrollments",
        modelName: "Enrollment",
        underscored: true,
        indexes: [
          {
            unique: true,
            name: "enrollment_course_learner_unique",
            fields: ["course_id", "learner_id"],
          },
          {
            name: "enrollment_learner_id_index",
            fields: ["learner_id"],
          },
        ],
      },
    );

    return Enrollment;
  }

  toSafeJSON() {
    return {
      id: this.id,
      courseId: this.courseId,
      learnerId: this.learnerId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
