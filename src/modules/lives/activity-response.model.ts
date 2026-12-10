import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
  type Sequelize,
} from "sequelize";
import type { LiveActivity } from "./live-activity.model.js";
import type { LiveParticipant } from "./live-participant.model.js";

export type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

export class ActivityResponse extends Model<
  InferAttributes<ActivityResponse>,
  InferCreationAttributes<ActivityResponse>
> {
  declare id: CreationOptional<string>;
  declare activityId: string;
  declare participantId: string;
  declare answer: JsonValue;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
  declare activity?: NonAttribute<LiveActivity>;
  declare participant?: NonAttribute<LiveParticipant>;

  static initModel(sequelize: Sequelize): typeof ActivityResponse {
    ActivityResponse.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        activityId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "activity_id",
        },
        participantId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "participant_id",
        },
        answer: {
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
        tableName: "activity_responses",
        modelName: "ActivityResponse",
        underscored: true,
      },
    );
    return ActivityResponse;
  }

  toSafeJSON() {
    return {
      id: this.id,
      activityId: this.activityId,
      participantId: this.participantId,
      answer: this.answer,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
