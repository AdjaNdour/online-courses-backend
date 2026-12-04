import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { pinoHttp } from 'pino-http'
import { env } from './config/env.js'
import { logger } from './config/logger.js'
import { sequelize } from './database/sequelize.js'
import { errorHandler } from './middlewares/error-handler.js'
import { notFound } from './middlewares/not-found.js'
import { requestId } from './middlewares/request-id.js'
import { createRateLimiter, generalRateLimitKey } from './middlewares/rate-limit.js'
import { asyncHandler } from './shared/async-handler.js'
import { sendSuccess } from './shared/api-response.js'

export const app = express()
app.disable('x-powered-by')
app.set('trust proxy', env.TRUST_PROXY)
app.use(requestId)
app.use(pinoHttp({ logger }))
app.use(helmet())
const frontendOrigins = new Set([env.FRONTEND_URL])
const frontendUrl = new URL(env.FRONTEND_URL)
if (
  env.NODE_ENV !== 'production' &&
  ['localhost', '127.0.0.1'].includes(frontendUrl.hostname)
) {
  const alternateHost =
    frontendUrl.hostname === 'localhost' ? '127.0.0.1' : 'localhost'
  frontendOrigins.add(
    `${frontendUrl.protocol}//${alternateHost}${frontendUrl.port ? `:${frontendUrl.port}` : ''}`,
  )
}
app.use(
  cors({
    origin: (origin, callback) =>
      callback(null, !origin || frontendOrigins.has(origin)),
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: false }))

app.use(
  createRateLimiter({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    limit: env.RATE_LIMIT_MAX,
    keyGenerator: generalRateLimitKey,
  }),
)

app.get('/api/health', (_request, response) =>
  sendSuccess(response, {
    status: 'ok',
    uptime_seconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  }),
)
app.get(
  '/api/health/database',
  asyncHandler(async (_request, response) => {
    await sequelize.authenticate()
    return sendSuccess(response, { status: 'ok', database: 'reachable' })
  }),
)

app.use(notFound)
app.use(errorHandler)
