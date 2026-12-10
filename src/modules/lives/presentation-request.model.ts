import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Sequelize,
} from "sequelize";

export class PresentationRequest extends Model<
  InferAttributes<PresentationRequest>,
  InferCreationAttributes<PresentationRequest>
> {
  declare id: CreationOptional<string>;
  declare liveSessionId: string;
  declare participantId: string;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  static initModel(sequelize: Sequelize): typeof PresentationRequest {
    PresentationRequest.init(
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
        participantId: {
          type: DataTypes.UUID,
          allowNull: false,
          field: "participant_id",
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
        tableName: "presentation_requests",
        modelName: "PresentationRequest",
        underscored: true,
      },
    );
    return PresentationRequest;
  }

  toSafeJSON() {
    return {
      id: this.id,
      liveSessionId: this.liveSessionId,
      participantId: this.participantId,
      createdAt: this.createdAt,
    };
  }
}
