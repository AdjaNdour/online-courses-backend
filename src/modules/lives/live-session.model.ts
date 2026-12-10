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
import type { User } from "../users/user.model.js";
import type { LiveParticipant } from "./live-participant.model.js";
import type { LiveActivity } from "./live-activity.model.js";

export const LIVE_SESSION_STATUSES = ["scheduled", "live", "ended"] as const;
export type LiveSessionStatus = (typeof LIVE_SESSION_STATUSES)[number];

export class LiveSession extends Model<
  InferAttributes<LiveSession>,
  InferCreationAttributes<LiveSession>
> {
  declare id: CreationOptional<string>;
  declare courseId: CreationOptional<string | null>;
  declare teacherId: string;
  declare title: string;
  declare slug: string;
  declare scheduledAt: Date;
  declare durationMinutes: number;
  declare status: CreationOptional<LiveSessionStatus>;
  declare roomName: string;
  declare startedAt: CreationOptional<Date | null>;
  declare endedAt: CreationOptional<Date | null>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare deletedAt: CreationOptional<Date | null>;
  declare course?: NonAttribute<Course | null>;
  declare teacher?: NonAttribute<User>;
  declare participants?: NonAttribute<LiveParticipant[]>;
  declare activities?: NonAttribute<LiveActivity[]>;

  static initModel(sequelize: Sequelize): typeof LiveSession {
    LiveSession.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        courseId: {
          type: DataTypes.UUID,
          allowNull: true,
          field: "course_id",
        },
        teacherId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "teacher_id",
        },
        title: {
          type: DataTypes.STRING(160),
          allowNull: false,
        },
        slug: {
          type: DataTypes.STRING(64),
          allowNull: false,
          unique: true,
        },
        scheduledAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: "scheduled_at",
        },
        durationMinutes: {
          type: DataTypes.INTEGER,
          allowNull: false,
          field: "duration_minutes",
        },
        status: {
          type: DataTypes.ENUM(...LIVE_SESSION_STATUSES),
          allowNull: false,
          defaultValue: "scheduled",
        },
        roomName: {
          type: DataTypes.STRING(100),
          allowNull: false,
          field: "room_name",
          unique: true,
        },
        startedAt: {
          type: DataTypes.DATE,
          allowNull: true,
          field: "started_at",
        },
        endedAt: {
          type: DataTypes.DATE,
          allowNull: true,
          field: "ended_at",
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
        tableName: "live_sessions",
        modelName: "LiveSession",
        underscored: true,
      },
    );
    return LiveSession;
  }

  toSafeJSON() {
    return {
      id: this.id,
      courseId: this.courseId,
      teacherId: this.teacherId,
      title: this.title,
      slug: this.slug,
      scheduledAt: this.scheduledAt,
      durationMinutes: this.durationMinutes,
      status: this.status,
      roomName: this.roomName,
      startedAt: this.startedAt,
      endedAt: this.endedAt,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
