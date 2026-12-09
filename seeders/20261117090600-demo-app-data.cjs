'use strict'

const { createHash, randomUUID } = require('node:crypto')

const courseId = 'c0000000-0000-4000-8000-000000000001'
const enrollmentId = 'e0000000-0000-4000-8000-000000000001'
const adminId = '10000000-0000-4000-8000-000000000001'
const teacherId = '10000000-0000-4000-8000-000000000002'
const learnerId = '10000000-0000-4000-8000-000000000003'

function hash(value) {
  return createHash('sha256').update(value).digest('hex')
}

module.exports = {
  async up(queryInterface) {
    const now = new Date()
    const expiredAt = new Date(now.getTime() - 24 * 60 * 60 * 1000)
    await queryInterface.bulkInsert('enrollments', [
      {
        id: enrollmentId,
        course_id: courseId,
        learner_id: learnerId,
        enrolled_at: expiredAt,
        created_at: expiredAt,
        updated_at: expiredAt,
        deleted_at: null,
      },
    ])

    await queryInterface.bulkInsert('lesson_progress', [
      {
        id: 'e2000000-0000-4000-8000-000000000001',
        enrollment_id: enrollmentId,
        lesson_id: 'b0000000-0000-4000-8000-000000000001',
        completed: true,
        completed_at: expiredAt,
        created_at: expiredAt,
        updated_at: expiredAt,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000002',
        enrollment_id: enrollmentId,
        lesson_id: 'b0000000-0000-4000-8000-000000000002',
        completed: false,
        completed_at: null,
        created_at: expiredAt,
        updated_at: expiredAt,
      },
    ])

    await queryInterface.bulkInsert('refresh_tokens', [
      {
        id: 'f0000000-0000-4000-8000-000000000001',
        user_id: adminId,
        session_id: randomUUID(),
        token_hash: hash(randomUUID()),
        jwt_id: randomUUID(),
        expires_at: expiredAt,
        revoked_at: expiredAt,
        revoke_reason: 'seed_expired',
        replaced_by_id: null,
        reuse_detected_at: null,
        user_agent: 'Demo seed',
        ip_address: '127.0.0.1',
        last_used_at: expiredAt,
        created_at: expiredAt,
        updated_at: expiredAt,
      },
      {
        id: 'f0000000-0000-4000-8000-000000000002',
        user_id: teacherId,
        session_id: randomUUID(),
        token_hash: hash(randomUUID()),
        jwt_id: randomUUID(),
        expires_at: expiredAt,
        revoked_at: expiredAt,
        revoke_reason: 'seed_expired',
        replaced_by_id: null,
        reuse_detected_at: null,
        user_agent: 'Demo seed',
        ip_address: '127.0.0.1',
        last_used_at: expiredAt,
        created_at: expiredAt,
        updated_at: expiredAt,
      },
      {
        id: 'f0000000-0000-4000-8000-000000000003',
        user_id: learnerId,
        session_id: randomUUID(),
        token_hash: hash(randomUUID()),
        jwt_id: randomUUID(),
        expires_at: expiredAt,
        revoked_at: expiredAt,
        revoke_reason: 'seed_expired',
        replaced_by_id: null,
        reuse_detected_at: null,
        user_agent: 'Demo seed',
        ip_address: '127.0.0.1',
        last_used_at: expiredAt,
        created_at: expiredAt,
        updated_at: expiredAt,
      },
    ])

    await queryInterface.bulkInsert('one_time_tokens', [
      {
        id: 'd0000000-0000-4000-8000-000000000001',
        user_id: learnerId,
        purpose: 'verify_email',
        token_hash: hash(randomUUID()),
        context_hash: null,
        expires_at: expiredAt,
        consumed_at: expiredAt,
        requested_ip: '127.0.0.1',
        created_at: expiredAt,
        updated_at: expiredAt,
      },
      {
        id: 'd0000000-0000-4000-8000-000000000002',
        user_id: learnerId,
        purpose: 'reset_password',
        token_hash: hash(randomUUID()),
        context_hash: null,
        expires_at: expiredAt,
        consumed_at: expiredAt,
        requested_ip: '127.0.0.1',
        created_at: expiredAt,
        updated_at: expiredAt,
      },
    ])

    await queryInterface.bulkInsert('auth_audit_events', [
      {
        id: 'e1000000-0000-4000-8000-000000000001',
        user_id: learnerId,
        event_type: 'auth.registered',
        status: 'success',
        email_hash: hash('learner@cours-alygne.test'),
        ip_address: '127.0.0.1',
        user_agent: 'Demo seed',
        metadata: JSON.stringify({ source: 'seed' }),
        created_at: expiredAt,
        updated_at: expiredAt,
      },
      {
        id: 'e1000000-0000-4000-8000-000000000002',
        user_id: learnerId,
        event_type: 'auth.login.succeeded',
        status: 'success',
        email_hash: hash('learner@cours-alygne.test'),
        ip_address: '127.0.0.1',
        user_agent: 'Demo seed',
        metadata: JSON.stringify({ source: 'seed' }),
        created_at: expiredAt,
        updated_at: expiredAt,
      },
      {
        id: 'e1000000-0000-4000-8000-000000000003',
        user_id: learnerId,
        event_type: 'auth.login.failed',
        status: 'failure',
        email_hash: hash('learner@cours-alygne.test'),
        ip_address: '127.0.0.1',
        user_agent: 'Demo seed',
        metadata: JSON.stringify({ reason: 'invalid_credentials', source: 'seed' }),
        created_at: expiredAt,
        updated_at: expiredAt,
      },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('auth_audit_events', {
      id: [
        'e1000000-0000-4000-8000-000000000001',
        'e1000000-0000-4000-8000-000000000002',
        'e1000000-0000-4000-8000-000000000003',
      ],
    })
    await queryInterface.bulkDelete('one_time_tokens', {
      id: [
        'd0000000-0000-4000-8000-000000000001',
        'd0000000-0000-4000-8000-000000000002',
      ],
    })
    await queryInterface.bulkDelete('refresh_tokens', {
      id: [
        'f0000000-0000-4000-8000-000000000001',
        'f0000000-0000-4000-8000-000000000002',
        'f0000000-0000-4000-8000-000000000003',
      ],
    })
    await queryInterface.bulkDelete('lesson_progress', {
      id: [
        'e2000000-0000-4000-8000-000000000001',
        'e2000000-0000-4000-8000-000000000002',
      ],
    })
    await queryInterface.bulkDelete('enrollments', {
      id: enrollmentId,
    })
  },
}
