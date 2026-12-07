import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
  type Sequelize,
} from "sequelize";
import { CourseEtat } from "./courseEtat.js";
import { CourseCategory } from "./courseCategory.js";
import { User } from "../users/user.model.js";
import type { Module } from "../modules/module.model.js";

export class Course extends Model<InferAttributes<Course>,InferCreationAttributes<Course>> {
    
  declare id: CreationOptional<string>;
  declare title: string;
  declare description: string | null;
  declare photo: CreationOptional<string | null>;
  declare category: CreationOptional<CourseCategory>;
  declare status: CourseEtat;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt: CreationOptional<Date | null>;
  declare teacher_id: string;
  declare user?: User;
  declare modules?: NonAttribute<Module[]>;

  static initModel(sequelize: Sequelize): typeof Course {
    Course.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false,
        },
        teacher_id: {
          type: DataTypes.UUID,
          allowNull: false,
          references: {
            model: "users",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "CASCADE",
        },
        title: {
          type: DataTypes.STRING(255),
          allowNull: false,
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        photo: {
          type: DataTypes.STRING(2048),
          allowNull: true,
        },
        category: {
          type: DataTypes.ENUM(...Object.values(CourseCategory)),
          allowNull: false,
          defaultValue: CourseCategory.OTHERS,
        },
        status: {
          type: DataTypes.ENUM("DRAFT", "PUBLISHED", "ARCHIVED"),
          allowNull: false,
          defaultValue: "DRAFT",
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
        tableName: "courses",
        modelName: "Course",
        underscored: true,
      },
    );
    return Course;
  }

  toSafeJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      photo: this.photo,
      category: this.category,
      status: this.status,
      teacher_id: this.teacher_id,
      ...(this.user ? { teacher: this.user.toSafeJSON() } : {}),
      created_at: this.createdAt,
      updated_at: this.updatedAt,
      ...(this.modules
        ? { modules: this.modules.map((module) => module.toSafeJSON()) }
        : {}),
    };
  }
}
