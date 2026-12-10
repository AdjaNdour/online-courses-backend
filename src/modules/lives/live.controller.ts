import type { Request, Response } from "express";
import { container } from "../../container/container.js";
import { sendSuccess } from "../../shared/api-response.js";
import type {
  CreateActivityResponseInput,
  CreateLiveActivityInput,
  CreateLiveSessionInput,
} from "./live.types.js";

export const LiveController = {
  async listCourseSessions(request: Request, response: Response) {
    const data = await container.liveService.listCourseSessions(
      String(request.params.courseId),
    );
    sendSuccess(response, data, 200);
  },

  async createSession(request: Request, response: Response) {
    const data = await container.liveService.createSession(
      request.validated?.body as CreateLiveSessionInput,
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, data, 201);
  },

  async joinPublic(request: Request, response: Response) {
    const result = await container.liveService.joinPublic(
      String(request.params.slug),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 201);
  },

  async joinEnrolled(request: Request, response: Response) {
    const result = await container.liveService.joinEnrolled(
      String(request.params.sessionId),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 200);
  },

  async startSession(request: Request, response: Response) {
    const result = await container.liveService.startSession(
      String(request.params.sessionId),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 200);
  },

  async admitParticipant(request: Request, response: Response) {
    const result = await container.liveService.admitParticipant(
      String(request.params.sessionId),
      String(request.params.participantId),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 200);
  },

  async listParticipants(request: Request, response: Response) {
    const result = await container.liveService.listParticipants(
      String(request.params.sessionId),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 200);
  },

  async exchangeParticipantTicket(request: Request, response: Response) {
    const { ticket } = request.validated?.body as { ticket: string };
    const result = await container.liveService.exchangeParticipantTicket(ticket);
    sendSuccess(response, result, 200);
  },

  async participantStatus(request: Request, response: Response) {
    const { ticket } = request.validated?.body as { ticket: string };
    const result = await container.liveService.getParticipantStatus(ticket);
    sendSuccess(response, result, 200);
  },

  async requestPresentation(request: Request, response: Response) {
    const { ticket } = request.validated?.body as { ticket: string };
    const result = await container.liveService.requestPresentation(ticket);
    sendSuccess(response, result, 201);
  },

  async createActivity(request: Request, response: Response) {
    const result = await container.liveService.createActivity(
      String(request.params.liveSessionId),
      request.validated?.body as CreateLiveActivityInput,
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 201);
  },

  async createActivityResponse(request: Request, response: Response) {
    const result = await container.liveService.createActivityResponse(
      String(request.params.activityId),
      request.validated?.body as CreateActivityResponseInput,
    );
    sendSuccess(response, result, 201);
  },

  async activityAnalytics(request: Request, response: Response) {
    const result = await container.liveService.getActivityAnalytics(
      String(request.params.activityId),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 200);
  },

  async liveEngagement(request: Request, response: Response) {
    const result = await container.liveService.getLiveEngagement(
      String(request.params.liveSessionId),
      request.auth!.userId,
      request.auth!.role,
    );
    sendSuccess(response, result, 200);
  },
};
