import { z } from "zod";
import { LIVE_ACTIVITY_TYPES } from "./live-activity.model.js";

export const liveSessionIdParamsSchema = z.object({
  sessionId: z.string().uuid(),
});

export const participantIdParamsSchema = liveSessionIdParamsSchema.extend({
  participantId: z.string().uuid(),
});

export const activityIdParamsSchema = z.object({
  activityId: z.string().uuid(),
});

export const liveSessionIdOnlyParamsSchema = z.object({
  liveSessionId: z.string().uuid(),
});

export const createLiveSessionSchema = z.object({
  courseId: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  scheduledAt: z.iso.datetime().transform((value) => new Date(value)),
  durationMinutes: z.number().int().min(1).max(480),
});

export const joinLiveSchema = z.object({});

export const participantTicketSchema = z.object({
  ticket: z.string().min(20).max(128),
});

export const createLiveActivitySchema = z.object({
  type: z.enum(LIVE_ACTIVITY_TYPES),
  title: z.string().trim().min(2).max(160),
  payload: z.record(z.string(), z.unknown()),
});

export const createActivityResponseSchema = participantTicketSchema.extend({
  answer: z.json(),
});
