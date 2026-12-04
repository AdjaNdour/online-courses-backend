import type { Request } from 'express'
import { ipKeyGenerator, rateLimit } from 'express-rate-limit'

type RateLimitOptions = Parameters<typeof rateLimit>[0]

function networkKey(request: Request): string {
  const address = request.ip ?? request.socket.remoteAddress ?? 'unknown'
  return ipKeyGenerator(address)
}

/** La limite générale protège le réseau. */
export function generalRateLimitKey(request: Request): string {
  return networkKey(request)
}

export function createRateLimiter(options: RateLimitOptions) {
  return rateLimit({
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ...options,
    handler: (request, response) => {
      response.status(429).json({
        success: false,
        error: {
          code: 'TOO_MANY_ATTEMPTS',
          message: 'Trop de tentatives. Réessayez plus tard.',
        },
        request_id: request.requestId,
      })
    },
  })
}
