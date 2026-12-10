'use strict'

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('live_sessions', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      course_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: 'courses', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      teacher_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      title: {
        type: Sequelize.STRING(160),
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING(64),
        allowNull: false,
        unique: true,
      },
      scheduled_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      duration_minutes: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('scheduled', 'live', 'ended'),
        allowNull: false,
        defaultValue: 'scheduled',
      },
      room_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      started_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      ended_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: null,
      },
    })

    await queryInterface.createTable('live_participants', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      live_session_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'live_sessions', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      name: {
        type: Sequelize.STRING(120),
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(190),
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('waiting', 'admitted'),
        allowNull: false,
        defaultValue: 'waiting',
      },
      ticket_hash: {
        type: Sequelize.STRING(64),
        allowNull: false,
        unique: true,
      },
      ticket_expires_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      admitted_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    })

    await queryInterface.createTable('live_activities', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      live_session_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'live_sessions', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      created_by: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      type: {
        type: Sequelize.ENUM('quiz', 'poll', 'reaction'),
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING(160),
        allowNull: false,
      },
      payload: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    })

    await queryInterface.createTable('activity_responses', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      activity_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'live_activities', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      participant_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'live_participants', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      answer: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    })

    await queryInterface.createTable('presentation_requests', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      live_session_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'live_sessions', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      participant_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: 'live_participants', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    })

    await queryInterface.addIndex('live_sessions', ['teacher_id', 'scheduled_at'], {
      name: 'live_sessions_teacher_schedule_idx',
    })
    await queryInterface.addIndex('live_participants', ['live_session_id', 'status'], {
      name: 'live_participants_session_status_idx',
    })
    await queryInterface.addIndex('live_activities', ['live_session_id', 'created_at'], {
      name: 'live_activities_session_created_idx',
    })
    await queryInterface.addIndex('activity_responses', ['activity_id', 'created_at'], {
      name: 'activity_responses_activity_created_idx',
    })
    await queryInterface.addIndex('presentation_requests', ['live_session_id', 'created_at'], {
      name: 'presentation_requests_session_created_idx',
    })
  },

  async down(queryInterface) {
    await queryInterface.dropTable('presentation_requests')
    await queryInterface.dropTable('activity_responses')
    await queryInterface.dropTable('live_activities')
    await queryInterface.dropTable('live_participants')
    await queryInterface.dropTable('live_sessions')
  },
}
