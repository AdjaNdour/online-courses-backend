import { Router } from "express";
import { z } from "zod";
import { authenticate, authorize } from "../../middlewares/authenticate.js";
import {
  validateBody,
  validateParams,
} from "../../middlewares/validate.js";
import { asyncHandler } from "../../shared/async-handler.js";
import { LiveController } from "./live.controller.js";
import {
  activityIdParamsSchema,
  createActivityResponseSchema,
  createLiveActivitySchema,
  createLiveSessionSchema,
  joinLiveSchema,
  liveSessionIdOnlyParamsSchema,
  liveSessionIdParamsSchema,
  participantIdParamsSchema,
  participantTicketSchema,
} from "./live.schema.js";

export const liveRouter = Router();

liveRouter.get(
  "/courses/:courseId/lives",
  validateParams(z.object({ courseId: z.string().uuid() })),
  asyncHandler(LiveController.listCourseSessions),
);
liveRouter.post(
  "/lives/public/:slug/join",
  authenticate,
  authorize("learner"),
  validateParams(z.object({ slug: z.string().min(1).max(64) })),
  validateBody(joinLiveSchema),
  asyncHandler(LiveController.joinPublic),
);
liveRouter.post(
  "/lives/participant/token",
  validateBody(participantTicketSchema),
  asyncHandler(LiveController.exchangeParticipantTicket),
);
liveRouter.post(
  "/lives/participant/status",
  validateBody(participantTicketSchema),
  asyncHandler(LiveController.participantStatus),
);
liveRouter.post(
  "/lives/participant/presentation-requests",
  validateBody(participantTicketSchema),
  asyncHandler(LiveController.requestPresentation),
);
liveRouter.post(
  "/activities/:activityId/responses",
  validateParams(activityIdParamsSchema),
  validateBody(createActivityResponseSchema),
  asyncHandler(LiveController.createActivityResponse),
);

liveRouter.post(
  "/lives",
  authenticate,
  authorize("teacher"),
  validateBody(createLiveSessionSchema),
  asyncHandler(LiveController.createSession),
);
liveRouter.post(
  "/lives/:sessionId/start",
  authenticate,
  authorize("teacher"),
  validateParams(liveSessionIdParamsSchema),
  asyncHandler(LiveController.startSession),
);
liveRouter.post(
  "/lives/:sessionId/join",
  authenticate,
  authorize("learner"),
  validateParams(liveSessionIdParamsSchema),
  asyncHandler(LiveController.joinEnrolled),
);
liveRouter.post(
  "/lives/:sessionId/participants/:participantId/admit",
  authenticate,
  authorize("teacher"),
  validateParams(participantIdParamsSchema),
  asyncHandler(LiveController.admitParticipant),
);
liveRouter.get(
  "/lives/:sessionId/participants",
  authenticate,
  authorize("teacher"),
  validateParams(liveSessionIdParamsSchema),
  asyncHandler(LiveController.listParticipants),
);
liveRouter.post(
  "/live-sessions/:liveSessionId/activities",
  authenticate,
  authorize("teacher"),
  validateParams(liveSessionIdOnlyParamsSchema),
  validateBody(createLiveActivitySchema),
  asyncHandler(LiveController.createActivity),
);
liveRouter.get(
  "/activities/:activityId/analytics",
  authenticate,
  authorize("teacher"),
  validateParams(activityIdParamsSchema),
  asyncHandler(LiveController.activityAnalytics),
);
liveRouter.get(
  "/live-sessions/:liveSessionId/engagement",
  authenticate,
  authorize("teacher"),
  validateParams(liveSessionIdOnlyParamsSchema),
  asyncHandler(LiveController.liveEngagement),
);
