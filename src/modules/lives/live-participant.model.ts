import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
  type Sequelize,
} from "sequelize";
import type { LiveSession } from "./live-session.model.js";
import type { ActivityResponse } from "./activity-response.model.js";

export const LIVE_PARTICIPANT_STATUSES = ["waiting", "admitted"] as const;
export type LiveParticipantStatus = (typeof LIVE_PARTICIPANT_STATUSES)[number];

export class LiveParticipant extends Model<
  InferAttributes<LiveParticipant>,
  InferCreationAttributes<LiveParticipant>
> {
  declare id: CreationOptional<string>;
  declare liveSessionId: string;
  declare name: string;
  declare email: string;
  declare status: CreationOptional<LiveParticipantStatus>;
  declare ticketHash: string;
  declare ticketExpiresAt: Date;
  declare admittedAt: CreationOptional<Date | null>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare liveSession?: NonAttribute<LiveSession>;
  declare responses?: NonAttribute<ActivityResponse[]>;

  static initModel(sequelize: Sequelize): typeof LiveParticipant {
    LiveParticipant.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        liveSessionId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "live_session_id",
        },
        name: {
          type: DataTypes.STRING(120),
          allowNull: false,
        },
        email: {
          type: DataTypes.STRING(190),
          allowNull: false,
        },
        status: {
          type: DataTypes.ENUM(...LIVE_PARTICIPANT_STATUSES),
          allowNull: false,
          defaultValue: "waiting",
        },
        ticketHash: {
          type: DataTypes.STRING(64),
          allowNull: false,
          unique: true,
          field: "ticket_hash",
        },
        ticketExpiresAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: "ticket_expires_at",
        },
        admittedAt: {
          type: DataTypes.DATE,
          allowNull: true,
          field: "admitted_at",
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
        tableName: "live_participants",
        modelName: "LiveParticipant",
        underscored: true,
      },
    );
    return LiveParticipant;
  }

  toSafeJSON() {
    return {
      id: this.id,
      liveSessionId: this.liveSessionId,
      name: this.name,
      email: this.email,
      status: this.status,
      ticketExpiresAt: this.ticketExpiresAt,
      admittedAt: this.admittedAt,
      createdAt: this.createdAt,
    };
  }
}
