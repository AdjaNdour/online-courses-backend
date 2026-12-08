import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Sequelize,
  type NonAttribute,
} from "sequelize";
import { Course } from "../courses/course.model.js";
import type { Lesson } from "../lessons/lesson.model.js";

export class Module extends Model<
  InferAttributes<Module>,
  InferCreationAttributes<Module>
> {
  declare id: CreationOptional<string>;
  declare title: string;
  declare description: string;
  declare position: CreationOptional<number>;
  declare courseId: string;
  declare course?: NonAttribute<Course>;
  declare lessons?: NonAttribute<Lesson[]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt: CreationOptional<Date | null>;

  static initModel(sequelize: Sequelize): typeof Module {
    Module.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          defaultValue: DataTypes.UUIDV4,
        },

        title: {
          type: DataTypes.STRING(120),
          allowNull: false,
        },

        description: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
        position: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 1,
        },
        courseId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "course_id",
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
          field: "delete_at",
          defaultValue: null,
        },
      },
      {
        sequelize,
        tableName: "modules",
        modelName: "Module",
        underscored: true,
      },
    );

    return Module;
  }

  static associate(): void {
    Module.belongsTo(Course, {
      as: "course",
      foreignKey: "courseId",
      onDelete: "CASCADE",
    });
  }

  toSafeJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      position: this.position,
      courseId: this.courseId,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      ...(this.lessons
        ? { lessons: this.lessons.map((lesson) => lesson.toSafeJSON()) }
        : {}),
    };
  }
}
