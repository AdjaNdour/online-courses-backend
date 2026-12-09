import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Sequelize,
  type NonAttribute,
} from "sequelize";

import type { Lesson } from "../lessons/lesson.model.js";
import { Enrollment } from "../enrollment/enrollment.model.js";

export class LessonProgress extends Model<
  InferAttributes<LessonProgress>,
  InferCreationAttributes<LessonProgress>
> {
  declare id: CreationOptional<string>;

  declare enrollmentId: string;
  declare lessonId: string;

  declare completed: CreationOptional<boolean>;
  declare completedAt: CreationOptional<Date | null>;

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  static initModel(sequelize: Sequelize): typeof LessonProgress {
    LessonProgress.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false,
        },

        enrollmentId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "enrollment_id",
        },

        lessonId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "lesson_id",
        },

        completed: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },

        completedAt: {
          type: DataTypes.DATE,
          allowNull: true,
          defaultValue: null,
          field: "completed_at",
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
      },
      {
        sequelize,
        tableName: "lesson_progress",
        modelName: "LessonProgress",
        underscored: true,
        indexes: [
          {
            unique: true,
            fields: ["enrollment_id", "lesson_id"],
          },
        ],
      },
    );

    return LessonProgress;
  }

  toSafeJSON() {
    return {
      id: this.id,
      enrollmentId: this.enrollmentId,
      lessonId: this.lessonId,
      completed: this.completed,
      completedAt: this.completedAt,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
