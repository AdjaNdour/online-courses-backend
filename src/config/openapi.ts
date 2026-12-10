const json = (schema: unknown) => ({
  content: { 'application/json': { schema } },
})

const body = (schema: string) => ({
  required: true,
  ...json({ $ref: `#/components/schemas/${schema}` }),
})

const error = (description: string) => ({
  description,
  ...json({ $ref: '#/components/schemas/ApiError' }),
})

const secured = { security: [{ bearerAuth: [] }] }

export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Cours-Alygne — Auth API',
    version: '1.0.0',
    description:
      'Socle pédagogique complet : comptes, JWT, sessions, vérification email, récupération du mot de passe et RBAC.',
  },
  servers: [{ url: 'http://localhost:3000/api', description: 'Développement local' }],
  tags: [
    { name: 'System' },
    { name: 'Authentication' },
    { name: 'Profile' },
    { name: 'Sessions' },
    { name: 'Users administration' },
    { name: 'Authorization demos' },
    { name: 'Courses' },
    { name: 'Live sessions' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      ApiError: {
        type: 'object',
        required: ['success', 'error', 'request_id'],
        properties: {
          success: { type: 'boolean', const: false },
          error: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
              code: { type: 'string', example: 'VALIDATION_ERROR' },
              message: { type: 'string' },
              details: {},
            },
          },
          request_id: { type: 'string', format: 'uuid' },
        },
      },
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          email: { type: 'string', format: 'email' },
          role: { type: 'string', enum: ['admin', 'teacher', 'learner'] },
          is_active: { type: 'boolean' },
          email_verified: { type: 'boolean' },
          email_verified_at: { type: ['string', 'null'], format: 'date-time' },
          last_login_at: { type: ['string', 'null'], format: 'date-time' },
          created_at: { type: 'string', format: 'date-time' },
          updated_at: { type: 'string', format: 'date-time' },
        },
      },
      TokenPair: {
        type: 'object',
        properties: {
          access_token: { type: 'string' },
          refresh_token: { type: 'string' },
          token_type: { type: 'string', const: 'Bearer' },
          expires_in: { type: 'integer', example: 900 },
          session_id: { type: 'string', format: 'uuid' },
        },
      },
      Session: {
        type: 'object',
        properties: {
          session_id: { type: 'string', format: 'uuid' },
          ip_address: { type: ['string', 'null'] },
          user_agent: { type: ['string', 'null'] },
          last_used_at: { type: 'string', format: 'date-time' },
          expires_at: { type: 'string', format: 'date-time' },
          is_current: { type: 'boolean' },
        },
      },
      RegisterInput: {
        type: 'object',
        required: ['name', 'email', 'phone', 'password', 'password_confirmation'],
        properties: {
          name: { type: 'string', example: 'Awa Ndiaye' },
          email: { type: 'string', format: 'email', example: 'awa@example.com' },
          phone: { type: 'string', pattern: '^\\+\\d{12}$', example: '+221770000000' },
          password: { type: 'string', format: 'password', example: 'Secret123!' },
          password_confirmation: {
            type: 'string',
            format: 'password',
            example: 'Secret123!',
          },
        },
      },
      LoginInput: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', format: 'password' },
        },
      },
      RefreshInput: {
        type: 'object',
        required: ['refresh_token'],
        properties: { refresh_token: { type: 'string' } },
      },
      ForgotPasswordInput: {
        type: 'object',
        required: ['email'],
        properties: { email: { type: 'string', format: 'email' } },
      },
      ResetPasswordInput: {
        type: 'object',
        required: ['token', 'password', 'password_confirmation'],
        properties: {
          token: { type: 'string' },
          password: { type: 'string', format: 'password' },
          password_confirmation: { type: 'string', format: 'password' },
        },
      },
      VerifyEmailInput: {
        type: 'object',
        required: ['token'],
        properties: { token: { type: 'string' } },
      },
      UpdateProfileInput: {
        type: 'object',
        required: ['name'],
        properties: { name: { type: 'string' } },
      },
      ChangePasswordInput: {
        type: 'object',
        required: ['current_password', 'password', 'password_confirmation'],
        properties: {
          current_password: { type: 'string', format: 'password' },
          password: { type: 'string', format: 'password' },
          password_confirmation: { type: 'string', format: 'password' },
        },
      },
      ChangeEmailInput: {
        type: 'object',
        required: ['email', 'current_password'],
        properties: {
          email: { type: 'string', format: 'email' },
          current_password: { type: 'string', format: 'password' },
        },
      },
      DeactivateAccountInput: {
        type: 'object',
        required: ['current_password', 'confirmation'],
        properties: {
          current_password: { type: 'string', format: 'password' },
          confirmation: { type: 'string', const: 'DESACTIVER' },
        },
      },
      UpdateUserRoleInput: {
        type: 'object',
        required: ['role'],
        properties: {
          role: { type: 'string', enum: ['admin', 'teacher', 'learner'] },
        },
      },
      UpdateUserActiveInput: {
        type: 'object',
        required: ['is_active'],
        properties: {
          is_active: { type: 'boolean' },
        },
      },
      CreateUserInput: {
        type: 'object',
        required: [
          'name',
          'email',
          'phone',
          'password',
          'password_confirmation',
          'role',
        ],
        properties: {
          name: { type: 'string', minLength: 2, maxLength: 120 },
          email: { type: 'string', format: 'email', maxLength: 190 },
          phone: { type: 'string', pattern: '^\\d{13}$' },
          password: { type: 'string', format: 'password' },
          password_confirmation: { type: 'string', format: 'password' },
          role: { type: 'string', enum: ['admin', 'teacher', 'learner'] },
          is_active: { type: 'boolean', default: true },
          email_verified: { type: 'boolean', default: false },
        },
      },
      CourseInput: {
        type: 'object',
        required: ['title', 'description'],
        properties: {
          title: { type: 'string', minLength: 2, maxLength: 120 },
          description: { type: 'string', maxLength: 1190 },
          photo: { type: ['string', 'null'], format: 'uri', maxLength: 2048 },
          category: { type: 'string', enum: ['dev', 'data', 'others'], default: 'others' },
        },
      },
      UpdateCourseInput: {
        type: 'object',
        properties: {
          title: { type: 'string', minLength: 3 },
          description: { type: 'string' },
          photo: { type: ['string', 'null'], format: 'uri', maxLength: 2048 },
          category: { type: 'string', enum: ['dev', 'data', 'others'] },
          status: { type: 'string', enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'] },
        },
      },
      ModuleInput: {
        type: 'object',
        required: ['title', 'description'],
        properties: {
          title: { type: 'string', minLength: 2, maxLength: 120 },
          description: { type: 'string', maxLength: 1190 },
        },
      },
      LessonInput: {
        type: 'object',
        required: ['title'],
        properties: {
          title: { type: 'string', minLength: 2, maxLength: 200 },
          content: { type: ['string', 'null'] },
        },
      },
      Course: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          teacher_id: { type: 'string', format: 'uuid' },
          title: { type: 'string' },
          description: { type: ['string', 'null'] },
          photo: { type: ['string', 'null'], format: 'uri' },
          category: { type: 'string', enum: ['dev', 'data', 'others'] },
          status: { type: 'string', enum: ['DRAFT', 'PUBLISHED', 'ARCHIVED'] },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Module: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          courseId: { type: 'string', format: 'uuid' },
          title: { type: 'string' },
          description: { type: 'string' },
          position: { type: 'integer' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Lesson: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          moduleId: { type: 'string', format: 'uuid' },
          title: { type: 'string' },
          content: { type: ['string', 'null'] },
          position: { type: 'integer' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      Enrollment: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          courseId: { type: 'string', format: 'uuid' },
          learnerId: { type: 'string', format: 'uuid' },
        },
      },
      ProgressInput: {
        type: 'object',
        required: ['completed'],
        properties: { completed: { type: 'boolean' } },
      },
      LiveSessionInput: {
        type: 'object',
        required: ['title', 'scheduledAt', 'durationMinutes'],
        properties: {
          courseId: { type: 'string', format: 'uuid' },
          title: { type: 'string', minLength: 2, maxLength: 160 },
          scheduledAt: { type: 'string', format: 'date-time' },
          durationMinutes: { type: 'integer', minimum: 1, maximum: 480 },
        },
      },
      JoinLiveInput: {
        type: 'object',
        description: 'Corps vide. Le nom et l’adresse e-mail sont lus depuis le compte authentifié.',
      },
      ParticipantTicketInput: {
        type: 'object',
        required: ['ticket'],
        properties: { ticket: { type: 'string', minLength: 20, maxLength: 128 } },
      },
      LiveSession: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          courseId: { type: ['string', 'null'], format: 'uuid' },
          teacherId: { type: 'string', format: 'uuid' },
          title: { type: 'string' },
          slug: { type: 'string' },
          scheduledAt: { type: 'string', format: 'date-time' },
          durationMinutes: { type: 'integer' },
          status: { type: 'string', enum: ['scheduled', 'live', 'ended'] },
        },
      },
    },
  },
  paths: {
    '/courses': {
      get: {
        tags: ['Courses'],
        operationId: 'getCourses',
        summary: 'Liste les cours publiés',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'per_page', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'search', in: 'query', schema: { type: 'string', maxLength: 20 } },
        ],
        responses: {
          '200': {
            description: 'Liste des cours',
            ...json({
              type: 'object',
              properties: {
                success: { type: 'boolean', const: true },
                data: {
                  type: 'object',
                  properties: {
                    courses: { type: 'array', items: { $ref: '#/components/schemas/Course' } },
                    pagination: { type: 'object' },
                  },
                },
                requestId: { type: 'string' },
              },
            }),
          },
        },
      },
      post: {
        ...secured,
        tags: ['Courses'],
        operationId: 'createCourse',
        summary: 'Crée un cours pour l’enseignant connecté',
        requestBody: body('CourseInput'),
        responses: {
          '200': {
            description: 'Cours créé',
            ...json({
              type: 'object',
              properties: {
                success: { type: 'boolean', const: true },
                data: { $ref: '#/components/schemas/Course' },
                requestId: { type: 'string' },
              },
            }),
          },
          '400': error('Données invalides'),
          '401': error('Non authentifié'),
          '403': error('Rôle insuffisant'),
        },
      },
    },
    '/courses/myCourses': {
      get: {
        ...secured,
        tags: ['Courses'],
        operationId: 'getTeacherCourses',
        summary: 'Liste les cours du professeur connecté',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'per_page', in: 'query', schema: { type: 'integer', minimum: 1 } },
          { name: 'search', in: 'query', schema: { type: 'string', maxLength: 20 } },
        ],
        responses: {
          '200': { description: 'Cours du professeur' },
          '401': error('Non authentifié'),
          '403': error('Professeur requis'),
        },
      },
    },
    '/courses/dashboard/summary': {
      get: {
        ...secured,
        tags: ['Courses'],
        operationId: 'getDashboardSummary',
        summary: 'Récupère les indicateurs du professeur connecté',
        responses: {
          '200': { description: 'Nombre de cours, d’apprenants, d’inscriptions et de lives' },
          '401': error('Non authentifié'),
          '403': error('Professeur ou administrateur requis'),
        },
      },
    },
    '/courses/{id}': {
      get: {
        tags: ['Courses'],
        operationId: 'getCourse',
        summary: 'Récupère un cours et son programme',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': {
            description: 'Cours trouvé',
            ...json({
              type: 'object',
              properties: {
                success: { type: 'boolean', const: true },
                data: { $ref: '#/components/schemas/Course' },
                requestId: { type: 'string' },
              },
            }),
          },
          '401': error('Non authentifié'),
          '403': error('Le cours ne vous appartient pas'),
          '404': error('Cours introuvable'),
        },
      },
      patch: {
        ...secured,
        tags: ['Courses'],
        operationId: 'updateCourse',
        summary: 'Modifie un cours appartenant à l’enseignant connecté',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: body('UpdateCourseInput'),
        responses: {
          '200': { description: 'Cours modifié' },
          '400': error('Données invalides'),
          '401': error('Non authentifié'),
          '403': error('Le cours ne vous appartient pas'),
          '404': error('Cours introuvable'),
        },
      },
      delete: {
        ...secured,
        tags: ['Courses'],
        operationId: 'deleteCourse',
        summary: 'Supprime logiquement un cours',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': { description: 'Cours supprimé' },
          '401': error('Non authentifié'),
          '403': error('Le cours ne vous appartient pas'),
          '404': error('Cours introuvable'),
        },
      },
    },
    '/courses/{id}/publish': {
      post: {
        ...secured,
        tags: ['Courses'],
        operationId: 'publishCourse',
        summary: 'Publie un cours appartenant à l’enseignant connecté',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          '200': { description: 'Cours publié' },
          '401': error('Non authentifié'),
          '403': error('Le cours ne vous appartient pas'),
          '404': error('Cours introuvable'),
        },
      },
    },
    '/courses/{courseId}/modules/': {
      post: {
        ...secured,
        tags: ['Courses'],
        operationId: 'createCourseModule',
        summary: 'Ajoute un module au cours',
        parameters: [
          {
            name: 'courseId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: body('ModuleInput'),
        responses: {
          '201': {
            description: 'Module créé',
            ...json({
              type: 'object',
              properties: {
                success: { type: 'boolean', const: true },
                data: { $ref: '#/components/schemas/Module' },
                requestId: { type: 'string' },
              },
            }),
          },
          '400': error('Données invalides'),
          '401': error('Non authentifié'),
          '403': error('Le cours ne vous appartient pas'),
          '404': error('Cours introuvable'),
        },
      },
    },
    '/courses/{courseId}/modules/{moduleId}/lessons': {
      post: {
        ...secured,
        tags: ['Courses'],
        operationId: 'createCourseModuleLesson',
        summary: 'Ajoute une leçon au module du cours',
        parameters: [
          {
            name: 'courseId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
          {
            name: 'moduleId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        requestBody: body('LessonInput'),
        responses: {
          '201': {
            description: 'Leçon créée',
            ...json({
              type: 'object',
              properties: {
                success: { type: 'boolean', const: true },
                data: { $ref: '#/components/schemas/Lesson' },
                requestId: { type: 'string' },
              },
            }),
          },
          '400': error('Données invalides'),
          '401': error('Non authentifié'),
          '403': error('Le cours ne vous appartient pas'),
          '404': error('Cours ou module introuvable'),
        },
      },
      '/courses/modules/{moduleId}/lessons': {
        post: {
          ...secured,
          tags: ['Courses'],
          operationId: 'createLessonByModule',
          summary: 'Ajoute une leçon à un module',
          parameters: [
            { name: 'moduleId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          requestBody: body('LessonInput'),
          responses: {
            '201': { description: 'Leçon créée' },
            '401': error('Non authentifié'),
            '403': error('Professeur requis'),
            '404': error('Module introuvable'),
          },
        },
      },
      '/courses/{courseId}/enroll': {
        post: {
          ...secured,
          tags: ['Courses'],
          operationId: 'enrollInCourse',
          summary: 'Inscrit l’apprenant connecté à un cours publié',
          parameters: [
            { name: 'courseId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          responses: {
            '201': { description: 'Inscription créée' },
            '401': error('Non authentifié'),
            '403': error('Apprenant requis'),
            '409': error('Déjà inscrit'),
          },
        },
      },
      '/courses/{courseId}/enrollments': {
        get: {
          ...secured,
          tags: ['Courses'],
          operationId: 'listCourseEnrollments',
          summary: 'Liste les inscrits d’un cours',
          parameters: [
            { name: 'courseId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          responses: { '200': { description: 'Liste des inscriptions' }, '403': error('Accès refusé') },
        },
        post: {
          ...secured,
          tags: ['Courses'],
          operationId: 'enrollLearnerInCourse',
          summary: 'Inscrit un apprenant à un cours',
          parameters: [
            { name: 'courseId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          requestBody: {
            required: true,
            ...json({
              type: 'object',
              required: ['learnerId'],
              properties: { learnerId: { type: 'string', format: 'uuid' } },
            }),
          },
          responses: { '201': { description: 'Inscription créée' }, '403': error('Accès refusé') },
        },
      },
      '/enrollments/me': {
        get: {
          ...secured,
          tags: ['Courses'],
          operationId: 'getMyEnrollments',
          summary: 'Liste les inscriptions de l’apprenant connecté',
          responses: { '200': { description: 'Inscriptions et progression' }, '403': error('Apprenant requis') },
        },
      },
      '/enrollments/{enrollmentId}/lessons/{lessonId}/progress': {
        put: {
          ...secured,
          tags: ['Courses'],
          operationId: 'updateLessonProgress',
          summary: 'Met à jour la progression d’une leçon',
          parameters: [
            { name: 'enrollmentId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
            { name: 'lessonId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          requestBody: body('ProgressInput'),
          responses: { '200': { description: 'Progression mise à jour' }, '403': error('Accès refusé') },
        },
      },
      '/courses/{courseId}/lives': {
        get: {
          tags: ['Live sessions'],
          operationId: 'listCourseLiveSessions',
          summary: 'Liste les lives d’un cours',
          parameters: [
            { name: 'courseId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          responses: { '200': { description: 'Lives du cours' }, '404': error('Cours introuvable') },
        },
      },
      '/lives': {
        post: {
          ...secured,
          tags: ['Live sessions'],
          operationId: 'createLiveSession',
          summary: 'Planifie un live (professeur uniquement)',
          requestBody: body('LiveSessionInput'),
          responses: { '201': { description: 'Live planifié' }, '403': error('Professeur requis') },
        },
      },
      '/lives/public/{slug}/join': {
        post: {
          ...secured,
          tags: ['Live sessions'],
          operationId: 'joinPublicLive',
          summary: 'Demande à rejoindre un live avec le lien d’invitation',
          parameters: [{ name: 'slug', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: body('JoinLiveInput'),
          responses: { '201': { description: 'Demande créée avec ticket' }, '403': error('Apprenant requis'), '404': error('Live introuvable') },
        },
      },
      '/lives/{sessionId}/join': {
        post: {
          ...secured,
          tags: ['Live sessions'],
          operationId: 'joinEnrolledLive',
          summary: 'Accède directement au live réservé aux apprenants inscrits',
          parameters: [{ name: 'sessionId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
          responses: { '200': { description: 'Session et jeton LiveKit si le live est démarré' }, '403': error('Inscription au cours requise') },
        },
      },
      '/lives/{sessionId}/start': {
        post: {
          ...secured,
          tags: ['Live sessions'],
          operationId: 'startLiveSession',
          summary: 'Démarre la salle et renvoie le jeton du professeur',
          parameters: [{ name: 'sessionId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
          responses: { '200': { description: 'Salle LiveKit prête' }, '403': error('Professeur propriétaire requis') },
        },
      },
      '/lives/{sessionId}/participants': {
        get: {
          ...secured,
          tags: ['Live sessions'],
          operationId: 'listLiveParticipants',
          summary: 'Liste les participants de la salle d’attente',
          parameters: [{ name: 'sessionId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
          responses: { '200': { description: 'Participants' }, '403': error('Professeur propriétaire requis') },
        },
      },
      '/lives/{sessionId}/participants/{participantId}/admit': {
        post: {
          ...secured,
          tags: ['Live sessions'],
          operationId: 'admitLiveParticipant',
          summary: 'Admet un participant dans le live',
          parameters: [
            { name: 'sessionId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
            { name: 'participantId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          ],
          responses: { '200': { description: 'Participant admis' }, '403': error('Professeur propriétaire requis') },
        },
      },
      '/lives/participant/token': {
        post: {
          tags: ['Live sessions'],
          operationId: 'exchangeLiveParticipantTicket',
          summary: 'Échange un ticket admis contre un jeton LiveKit',
          requestBody: body('ParticipantTicketInput'),
          responses: { '200': { description: 'Jeton temporaire LiveKit' }, '403': error('Admission requise') },
        },
      },
      '/lives/participant/status': {
        post: {
          tags: ['Live sessions'],
          operationId: 'getLiveParticipantStatus',
          summary: 'Vérifie l’admission et l’état du live à partir du ticket',
          requestBody: body('ParticipantTicketInput'),
          responses: { '200': { description: 'État du participant et jeton si admis et en direct' }, '410': error('Ticket invalide ou expiré') },
        },
      },
      '/lives/participant/presentation-requests': {
        post: {
          tags: ['Live sessions'],
          operationId: 'requestLivePresentation',
          summary: 'Demande au professeur la permission de présenter',
          requestBody: body('ParticipantTicketInput'),
          responses: { '201': { description: 'Demande envoyée' }, '403': error('Admission requise') },
        },
      },
    },
    '/health': {
      get: {
        tags: ['System'],
        operationId: 'health',
        summary: 'Vérifie le processus HTTP',
        responses: { '200': { description: 'API disponible' } },
      },
    },
    '/health/database': {
      get: {
        tags: ['System'],
        operationId: 'databaseHealth',
        summary: 'Vérifie la connexion MySQL',
        responses: { '200': { description: 'MySQL disponible' }, '500': error('MySQL indisponible') },
      },
    },
    '/auth/register': {
      post: {
        tags: ['Authentication'],
        operationId: 'register',
        summary: 'Crée un compte apprenant et une première session',
        requestBody: body('RegisterInput'),
        responses: {
          '201': { description: 'Compte créé' },
          '400': error('Données invalides'),
          '409': error('Email déjà utilisé'),
          '429': error('Trop de tentatives'),
        },
      },
    },
    '/auth/login': {
      post: {
        tags: ['Authentication'],
        operationId: 'login',
        summary: 'Ouvre une session',
        requestBody: body('LoginInput'),
        responses: {
          '200': { description: 'Utilisateur et paire de jetons' },
          '401': error('Identifiants invalides'),
          '429': error('Compte ou IP limité'),
        },
      },
    },
    '/auth/refresh': {
      post: {
        tags: ['Authentication'],
        operationId: 'refresh',
        summary: 'Effectue la rotation du refresh token',
        requestBody: body('RefreshInput'),
        responses: {
          '200': { description: 'Nouvelle paire de jetons' },
          '401': error('Jeton invalide, expiré ou réutilisé'),
        },
      },
    },
    '/auth/logout': {
      post: {
        tags: ['Authentication'],
        operationId: 'logout',
        summary: 'Révoque la session du refresh token',
        requestBody: body('RefreshInput'),
        responses: { '200': { description: 'Déconnexion idempotente' } },
      },
    },
    '/auth/forgot-password': {
      post: {
        tags: ['Authentication'],
        operationId: 'forgotPassword',
        summary: 'Demande un lien sans révéler si le compte existe',
        requestBody: body('ForgotPasswordInput'),
        responses: { '202': { description: 'Demande acceptée' }, '429': error('Limite atteinte') },
      },
    },
    '/auth/reset-password': {
      post: {
        tags: ['Authentication'],
        operationId: 'resetPassword',
        summary: 'Consomme un token et remplace le mot de passe',
        requestBody: body('ResetPasswordInput'),
        responses: { '200': { description: 'Mot de passe modifié' }, '410': error('Token expiré ou utilisé') },
      },
    },
    '/auth/email/verify': {
      post: {
        tags: ['Authentication'],
        operationId: 'verifyEmail',
        summary: 'Vérifie une adresse avec un token à usage unique',
        requestBody: body('VerifyEmailInput'),
        responses: { '200': { description: 'Adresse vérifiée' }, '410': error('Token expiré ou utilisé') },
      },
    },
    '/auth/me': {
      get: {
        ...secured,
        tags: ['Profile'],
        operationId: 'me',
        summary: 'Retourne le profil courant',
        responses: { '200': { description: 'Profil' }, '401': error('Non authentifié') },
      },
    },
    '/auth/profile': {
      patch: {
        ...secured,
        tags: ['Profile'],
        operationId: 'updateProfile',
        summary: 'Modifie le nom du profil',
        requestBody: body('UpdateProfileInput'),
        responses: { '200': { description: 'Profil modifié' }, '401': error('Non authentifié') },
      },
    },
    '/auth/password': {
      patch: {
        ...secured,
        tags: ['Profile'],
        operationId: 'changePassword',
        summary: 'Change le mot de passe et révoque toutes les sessions',
        requestBody: body('ChangePasswordInput'),
        responses: { '200': { description: 'Mot de passe modifié' }, '401': error('Mot de passe actuel incorrect') },
      },
    },
    '/auth/email/change': {
      post: {
        ...secured,
        tags: ['Profile'],
        operationId: 'changeEmail',
        summary: 'Change l’email, révoque les sessions et demande une vérification',
        requestBody: body('ChangeEmailInput'),
        responses: { '200': { description: 'Adresse modifiée' }, '409': error('Adresse déjà utilisée') },
      },
    },
    '/auth/email/verification-notification': {
      post: {
        ...secured,
        tags: ['Profile'],
        operationId: 'resendVerification',
        summary: 'Renvoie le lien de vérification',
        responses: { '202': { description: 'Demande acceptée' }, '429': error('Limite atteinte') },
      },
    },
    '/auth/logout-all': {
      post: {
        ...secured,
        tags: ['Sessions'],
        operationId: 'logoutAll',
        summary: 'Révoque toutes les sessions',
        responses: { '200': { description: 'Toutes les sessions sont révoquées' } },
      },
    },
    '/auth/sessions': {
      get: {
        ...secured,
        tags: ['Sessions'],
        operationId: 'listSessions',
        summary: 'Liste les appareils connectés',
        responses: { '200': { description: 'Sessions actives' } },
      },
    },
    '/auth/sessions/{sessionId}': {
      delete: {
        ...secured,
        tags: ['Sessions'],
        operationId: 'revokeSession',
        summary: 'Révoque une session appartenant au compte',
        parameters: [{ name: 'sessionId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        responses: { '200': { description: 'Session révoquée' }, '404': error('Session introuvable') },
      },
    },
    '/auth/account': {
      delete: {
        ...secured,
        tags: ['Profile'],
        operationId: 'deactivateAccount',
        summary: 'Désactive le compte après confirmation',
        requestBody: body('DeactivateAccountInput'),
        responses: {
          '200': { description: 'Compte désactivé' },
          '400': error('Confirmation invalide'),
          '401': error('Mot de passe actuel incorrect'),
          '403': error('Action interdite'),
        },
      },
    },
    '/users': {
      get: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'listUsers',
        summary: 'Liste, filtre et pagine les utilisateurs',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
          {
            name: 'per_page',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 },
          },
          { name: 'search', in: 'query', schema: { type: 'string', maxLength: 100 } },
          {
            name: 'role',
            in: 'query',
            schema: { type: 'string', enum: ['admin', 'teacher', 'learner'] },
          },
          { name: 'is_active', in: 'query', schema: { type: 'boolean' } },
          { name: 'is_verified', in: 'query', schema: { type: 'boolean' } },
        ],
        responses: { '200': { description: 'Liste paginée' }, '403': error('Admin requis') },
      },
      post: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'createUser',
        summary: 'Crée un utilisateur avec un rôle',
        requestBody: body('CreateUserInput'),
        responses: { '201': { description: 'Utilisateur créé' }, '409': error('Email utilisé') },
      },
    },
    '/users/lookup': {
      get: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'lookupLearnerByEmail',
        summary: 'Retrouve un apprenant actif par adresse e-mail',
        parameters: [
          {
            name: 'email',
            in: 'query',
            required: true,
            schema: { type: 'string', format: 'email', maxLength: 190 },
          },
        ],
        responses: {
          '200': { description: 'Apprenant retrouvé sans informations sensibles' },
          '403': error('Professeur ou administrateur requis'),
          '404': error('Aucun apprenant actif ne correspond à cette adresse'),
        },
      },
    },
    '/users/{id}': {
      get: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'showUser',
        summary: 'Affiche un utilisateur',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        responses: { '200': { description: 'Utilisateur' }, '404': error('Introuvable') },
      },
    },
    '/users/{id}/role': {
      patch: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'updateUserRole',
        summary: 'Modifie le rôle et révoque les sessions',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        requestBody: body('UpdateUserRoleInput'),
        responses: { '200': { description: 'Rôle modifié' }, '403': error('Dernier admin protégé') },
      },
    },
    '/users/{id}/active': {
      patch: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'updateUserStatus',
        summary: 'Active ou désactive un compte',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        requestBody: body('UpdateUserActiveInput'),
        responses: { '200': { description: 'Statut modifié' }, '403': error('Action interdite') },
      },
    },
    '/users/{id}/revoke-sessions': {
      post: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'adminRevokeSessions',
        summary: 'Révoque toutes les sessions d’un utilisateur',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        responses: { '200': { description: 'Sessions révoquées' } },
      },
    },
    '/users/{id}/security-events': {
      get: {
        ...secured,
        tags: ['Users administration'],
        operationId: 'listSecurityEvents',
        summary: 'Liste les derniers événements d’authentification',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        responses: { '200': { description: 'Événements' } },
      },
    },
    
    '/demo/authenticated': {
      get: {
        ...secured,
        tags: ['Authorization demos'],
        operationId: 'demoAuthenticated',
        summary: 'Démontre authenticate',
        responses: { '200': { description: 'Autorisé' }, '401': error('Non authentifié') },
      },
    },
    '/demo/verified': {
      get: {
        ...secured,
        tags: ['Authorization demos'],
        operationId: 'demoVerified',
        summary: 'Démontre requireVerifiedEmail',
        responses: { '200': { description: 'Autorisé' }, '403': error('Email non vérifié') },
      },
    },
    '/demo/admin': {
      get: {
        ...secured,
        tags: ['Authorization demos'],
        operationId: 'demoAdmin',
        summary: 'Démontre authorize(admin)',
        responses: { '200': { description: 'Autorisé' }, '403': error('Rôle insuffisant') },
      },
    },
    '/demo/teaching-team': {
      get: {
        ...secured,
        tags: ['Authorization demos'],
        operationId: 'demoTeachingTeam',
        summary: 'Démontre authorize(admin, teacher)',
        responses: { '200': { description: 'Autorisé' }, '403': error('Rôle insuffisant') },
      },
    },
  },
} as const
