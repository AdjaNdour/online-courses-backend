import { LiveSession } from "./live-session.model.js";
import { LiveParticipant } from "./live-participant.model.js";
import { LiveActivity } from "./live-activity.model.js";
import { ActivityResponse } from "./activity-response.model.js";
import { PresentationRequest } from "./presentation-request.model.js";
import type { CreateLiveSessionRecord } from "./live.types.js";

export class LiveRepository {
  createSession(data: CreateLiveSessionRecord): Promise<LiveSession> {
    return LiveSession.create(data);
  }

  findSessionById(id: string): Promise<LiveSession | null> {
    return LiveSession.findOne({ where: { id, deletedAt: null } });
  }

  findSessionBySlug(slug: string): Promise<LiveSession | null> {
    return LiveSession.findOne({ where: { slug, deletedAt: null } });
  }

  findSessionsByCourseId(courseId: string): Promise<LiveSession[]> {
    return LiveSession.findAll({
      where: { courseId, deletedAt: null },
      order: [["scheduledAt", "ASC"]],
    });
  }

  async updateSession(
    session: LiveSession,
    data: Partial<LiveSession>,
  ): Promise<LiveSession> {
    return session.update(data);
  }

  createParticipant(data: {
    liveSessionId: string;
    name: string;
    email: string;
    ticketHash: string;
    ticketExpiresAt: Date;
    status?: LiveParticipant["status"];
    admittedAt?: Date | null;
  }): Promise<LiveParticipant> {
    return LiveParticipant.create(data);
  }

  findParticipantById(id: string): Promise<LiveParticipant | null> {
    return LiveParticipant.findByPk(id);
  }

  findParticipantByTicketHash(ticketHash: string): Promise<LiveParticipant | null> {
    return LiveParticipant.findOne({ where: { ticketHash } });
  }

  findParticipantBySessionAndEmail(
    liveSessionId: string,
    email: string,
  ): Promise<LiveParticipant | null> {
    return LiveParticipant.findOne({ where: { liveSessionId, email } });
  }

  async updateParticipant(
    participant: LiveParticipant,
    data: Partial<LiveParticipant>,
  ): Promise<LiveParticipant> {
    return participant.update(data);
  }

  findParticipants(liveSessionId: string): Promise<LiveParticipant[]> {
    return LiveParticipant.findAll({
      where: { liveSessionId },
      order: [["createdAt", "ASC"]],
    });
  }

  createActivity(data: {
    liveSessionId: string;
    createdBy: string;
    type: LiveActivity["type"];
    title: string;
    payload: Record<string, unknown>;
  }): Promise<LiveActivity> {
    return LiveActivity.create(data);
  }

  findActivityById(id: string): Promise<LiveActivity | null> {
    return LiveActivity.findByPk(id);
  }

  findActivitiesBySession(liveSessionId: string): Promise<LiveActivity[]> {
    return LiveActivity.findAll({
      where: { liveSessionId },
      include: [
        {
          model: ActivityResponse,
          as: "responses",
          include: [{ model: LiveParticipant, as: "participant" }],
        },
      ],
      order: [["createdAt", "ASC"]],
    });
  }

  findResponsesByActivity(activityId: string): Promise<ActivityResponse[]> {
    return ActivityResponse.findAll({
      where: { activityId },
      include: [{ model: LiveParticipant, as: "participant" }],
      order: [["createdAt", "ASC"]],
    });
  }

  createResponse(data: {
    activityId: string;
    participantId: string;
    answer: ActivityResponse["answer"];
  }): Promise<ActivityResponse> {
    return ActivityResponse.create(data);
  }

  createPresentationRequest(data: {
    liveSessionId: string;
    participantId: string;
  }): Promise<PresentationRequest> {
    return PresentationRequest.create(data);
  }

  findPresentationRequests(liveSessionId: string): Promise<PresentationRequest[]> {
    return PresentationRequest.findAll({
      where: { liveSessionId },
      order: [["createdAt", "ASC"]],
    });
  }
}
