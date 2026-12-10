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

export const LIVE_ACTIVITY_TYPES = ["quiz", "poll", "reaction"] as const;
export type LiveActivityType = (typeof LIVE_ACTIVITY_TYPES)[number];

export class LiveActivity extends Model<
  InferAttributes<LiveActivity>,
  InferCreationAttributes<LiveActivity>
> {
  declare id: CreationOptional<string>;
  declare liveSessionId: string;
  declare createdBy: string;
  declare type: LiveActivityType;
  declare title: string;
  declare payload: Record<string, unknown>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare liveSession?: NonAttribute<LiveSession>;
  declare responses?: NonAttribute<ActivityResponse[]>;

  static initModel(sequelize: Sequelize): typeof LiveActivity {
    LiveActivity.init(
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
        createdBy: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "created_by",
        },
        type: {
          type: DataTypes.ENUM(...LIVE_ACTIVITY_TYPES),
          allowNull: false,
        },
        title: {
          type: DataTypes.STRING(160),
          allowNull: false,
        },
        payload: {
          type: DataTypes.JSON,
          allowNull: false,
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
        tableName: "live_activities",
        modelName: "LiveActivity",
        underscored: true,
      },
    );
    return LiveActivity;
  }

  toSafeJSON() {
    return {
      id: this.id,
      liveSessionId: this.liveSessionId,
      createdBy: this.createdBy,
      type: this.type,
      title: this.title,
      payload: this.payload,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
