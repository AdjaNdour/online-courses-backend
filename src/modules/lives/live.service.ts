import { randomBytes, randomUUID } from "node:crypto";
import type { UserRole } from "../users/user.model.js";
import { CourseEtat } from "../courses/courseEtat.js";
import type { ICourseRepository } from "../courses/courseRepository.interface.js";
import type { IEnrollmentRepository } from "../enrollment/enrollmentRepository.interface.js";
import type { IUserRepository } from "../users/user.interface.js";
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  GoneError,
  NotFoundError,
} from "../../shared/errors.js";
import { hashToken } from "../../shared/token.js";
import type { ActivityResponse } from "./activity-response.model.js";
import type { LiveParticipant } from "./live-participant.model.js";
import type { LiveSession } from "./live-session.model.js";
import type { LiveRepository } from "./live.repository.js";
import type {
  CreateActivityResponseInput,
  CreateLiveActivityInput,
  CreateLiveSessionInput,
} from "./live.types.js";
import type { LiveKitService } from "./livekit.service.js";

const TICKET_LIFETIME_DAYS = 30;

export class LiveService {
  constructor(
    private readonly repo: LiveRepository,
    private readonly courses: ICourseRepository,
    private readonly liveKit: LiveKitService,
    private readonly enrollments: IEnrollmentRepository,
    private readonly users: IUserRepository,
  ) {}

  createSession = async (
    input: CreateLiveSessionInput,
    teacherId: string,
    role: UserRole,
  ) => {
    if (role !== "teacher") {
      throw new ForbiddenError("Seul un professeur peut planifier un live.");
    }

    if (input.courseId) {
      const course = await this.courses.findById(input.courseId);
      if (!course) throw new NotFoundError("Cours introuvable.");
      if (course.teacher_id !== teacherId) {
        throw new ForbiddenError();
      }
    }

    const slug = randomBytes(12).toString("base64url");
    const session = await this.repo.createSession({
      ...input,
      teacherId,
      slug,
      roomName: `live-${randomUUID()}`,
    });
    return session.toSafeJSON();
  };

  listCourseSessions = async (courseId: string) => {
    const course = await this.courses.findById(courseId);
    if (!course) throw new NotFoundError("Cours introuvable.");
    const sessions = await this.repo.findSessionsByCourseId(courseId);
    return sessions.map((session) => session.toSafeJSON());
  };

  joinPublic = async (slug: string, learnerId: string, role: UserRole) => {
    if (role !== "learner") {
      throw new ForbiddenError("Seuls les apprenants peuvent rejoindre ce live.");
    }
    const session = await this.requireSessionBySlug(slug);
    if (session.status === "ended") {
      throw new ConflictError("Ce live est terminé.");
    }

    const user = await this.users.findById(learnerId);
    if (!user || !user.isActive) {
      throw new NotFoundError("Compte apprenant introuvable.");
    }
    const enrollment = session.courseId
      ? await this.enrollments.findByCourseAndLearner(
          session.courseId,
          learnerId,
        )
      : null;
    const existing = await this.repo.findParticipantBySessionAndEmail(
      session.id,
      user.email,
    );
    const ticket = randomBytes(32).toString("base64url");
    const ticketExpiresAt = new Date(
      Math.max(
        Date.now() + TICKET_LIFETIME_DAYS * 24 * 60 * 60 * 1000,
        session.scheduledAt.getTime() +
          (session.durationMinutes + 60) * 60 * 1000,
      ),
    );
    const admitted = Boolean(enrollment) || existing?.status === "admitted";
    const participant = existing
      ? await this.repo.updateParticipant(existing, {
          name: user.name,
          ticketHash: hashToken(ticket),
          ticketExpiresAt,
          ...(admitted
            ? { status: "admitted" as const, admittedAt: existing.admittedAt ?? new Date() }
            : {}),
        })
      : await this.repo.createParticipant({
          liveSessionId: session.id,
          name: user.name,
          email: user.email,
          ticketHash: hashToken(ticket),
          ticketExpiresAt,
          status: admitted ? "admitted" : "waiting",
          admittedAt: admitted ? new Date() : null,
        });

    return {
      participant: participant.toSafeJSON(),
      ticket,
      session: session.toSafeJSON(),
    };
  };

  joinEnrolled = async (
    sessionId: string,
    learnerId: string,
    role: UserRole,
  ) => {
    if (role !== "learner") {
      throw new ForbiddenError("Seuls les apprenants peuvent rejoindre ce live.");
    }
    const session = await this.requireSession(sessionId);
    if (session.status === "ended") {
      throw new ConflictError("Ce live est terminé.");
    }
    if (
      !session.courseId ||
      !(await this.enrollments.findByCourseAndLearner(
        session.courseId,
        learnerId,
      ))
    ) {
      throw new ForbiddenError("Vous n’êtes pas inscrit à ce cours.");
    }

    const user = await this.users.findById(learnerId);
    if (!user || !user.isActive) {
      throw new NotFoundError("Compte apprenant introuvable.");
    }
    return {
      session: session.toSafeJSON(),
      credentials:
        session.status === "live"
          ? this.liveKit.createParticipantToken({
              roomName: session.roomName,
              participantId: learnerId,
              name: user.name,
            })
          : null,
    };
  };

  startSession = async (
    sessionId: string,
    actorId: string,
    role: UserRole,
  ) => {
    if (role !== "teacher") {
      throw new ForbiddenError("Seul un professeur peut démarrer un live.");
    }
    const session = await this.requireSession(sessionId);
    this.verifyOwner(session, actorId, role);
    if (session.status === "ended") {
      throw new ConflictError("Un live terminé ne peut pas être redémarré.");
    }
    if (session.status !== "live") {
      await this.liveKit.createRoom(session.roomName);
      await this.repo.updateSession(session, {
        status: "live",
        startedAt: new Date(),
      });
    }

    const token = this.liveKit.createTeacherToken({
      roomName: session.roomName,
      teacherId: actorId,
      name: "Professeur",
    });
    return {
      ...session.toSafeJSON(),
      status: "live" as const,
      startedAt: session.startedAt ?? new Date(),
      ...token,
    };
  };

  listParticipants = async (
    sessionId: string,
    actorId: string,
    role: UserRole,
  ) => {
    if (role !== "teacher") {
      throw new ForbiddenError();
    }
    const session = await this.requireSession(sessionId);
    this.verifyOwner(session, actorId, role);
    const participants = await this.repo.findParticipants(session.id);
    return participants.map((participant) => participant.toSafeJSON());
  };

  admitParticipant = async (
    sessionId: string,
    participantId: string,
    actorId: string,
    role: UserRole,
  ) => {
    const session = await this.requireSession(sessionId);
    this.verifyOwner(session, actorId, role);
    const participant = await this.repo.findParticipantById(participantId);
    if (!participant || participant.liveSessionId !== session.id) {
      throw new NotFoundError("Participant introuvable.");
    }
    if (participant.status === "admitted") return participant.toSafeJSON();

    const updated = await this.repo.updateParticipant(participant, {
      status: "admitted",
      admittedAt: new Date(),
    });
    return updated.toSafeJSON();
  };

  exchangeParticipantTicket = async (ticket: string) => {
    const participant = await this.requireAdmittedParticipant(ticket);
    const session = await this.requireSession(participant.liveSessionId);
    if (session.status !== "live") {
      throw new ConflictError("La salle LiveKit n’est pas démarrée.");
    }
    return this.liveKit.createParticipantToken({
      roomName: session.roomName,
      participantId: participant.id,
      name: participant.name,
    });
  };

  getParticipantStatus = async (ticket: string) => {
    const participant = await this.requireParticipant(ticket);
    const session = await this.requireSession(participant.liveSessionId);
    return {
      participant: participant.toSafeJSON(),
      session: session.toSafeJSON(),
      credentials:
        participant.status === "admitted" && session.status === "live"
          ? this.liveKit.createParticipantToken({
              roomName: session.roomName,
              participantId: participant.id,
              name: participant.name,
            })
          : null,
    };
  };

  requestPresentation = async (ticket: string) => {
    const participant = await this.requireAdmittedParticipant(ticket);
    const session = await this.requireSession(participant.liveSessionId);
    if (session.status !== "live") {
      throw new ConflictError("La salle LiveKit n’est pas démarrée.");
    }
    const request = await this.repo.createPresentationRequest({
      liveSessionId: session.id,
      participantId: participant.id,
    });
    return { ...request.toSafeJSON(), status: "pending" as const };
  };

  createActivity = async (
    sessionId: string,
    input: CreateLiveActivityInput,
    actorId: string,
    role: UserRole,
  ) => {
    const session = await this.requireSession(sessionId);
    this.verifyOwner(session, actorId, role);
    if (session.status === "ended") {
      throw new ConflictError("Impossible d’ajouter une activité à un live terminé.");
    }
    const activity = await this.repo.createActivity({
      liveSessionId: session.id,
      createdBy: actorId,
      ...input,
    });
    return activity.toSafeJSON();
  };

  createActivityResponse = async (
    activityId: string,
    input: CreateActivityResponseInput,
  ) => {
    const activity = await this.repo.findActivityById(activityId);
    if (!activity) throw new NotFoundError("Activité introuvable.");
    const participant = await this.requireAdmittedParticipant(input.ticket);
    if (participant.liveSessionId !== activity.liveSessionId) {
      throw new ForbiddenError("Cette activité ne correspond pas à votre live.");
    }
    const session = await this.requireSession(participant.liveSessionId);
    if (session.status !== "live") {
      throw new ConflictError("Les réponses sont fermées pour ce live.");
    }

    const response = await this.repo.createResponse({
      activityId,
      participantId: participant.id,
      answer: input.answer,
    });
    return response.toSafeJSON();
  };

  getActivityAnalytics = async (
    activityId: string,
    actorId: string,
    role: UserRole,
  ) => {
    const activity = await this.repo.findActivityById(activityId);
    if (!activity) throw new NotFoundError("Activité introuvable.");
    const session = await this.requireSession(activity.liveSessionId);
    this.verifyOwner(session, actorId, role);

    const [participants, responses] = await Promise.all([
      this.repo.findParticipants(session.id),
      this.repo.findResponsesByActivity(activity.id),
    ]);
    const latestResponses = new Map<string, ActivityResponse>();
    for (const response of responses) {
      latestResponses.set(response.participantId, response);
    }

    return {
      curve: responses.map((response, index) => ({
        at: response.createdAt,
        count: index + 1,
      })),
      states: {
        participants: participants.length,
        waiting: participants.filter((participant) => participant.status === "waiting").length,
        admitted: participants.filter((participant) => participant.status === "admitted").length,
        responded: latestResponses.size,
        notResponded: Math.max(0, participants.length - latestResponses.size),
      },
      responses: responses.map((response) =>
        this.serializeResponse(response),
      ),
    };
  };

  getLiveEngagement = async (
    sessionId: string,
    actorId: string,
    role: UserRole,
  ) => {
    const session = await this.requireSession(sessionId);
    this.verifyOwner(session, actorId, role);
    const [participants, activities, presentationRequests] = await Promise.all([
      this.repo.findParticipants(session.id),
      this.repo.findActivitiesBySession(session.id),
      this.repo.findPresentationRequests(session.id),
    ]);

    const reactions: Array<Record<string, unknown>> = [];
    const timeline: Array<{
      at: Date;
      type: string;
      participantId?: string;
      participantName?: string;
      activityId?: string;
      data?: unknown;
    }> = [];
    if (session.startedAt) {
      timeline.push({ at: session.startedAt, type: "session_started" });
    }

    for (const participant of participants) {
      if (participant.admittedAt) {
        timeline.push({
          at: participant.admittedAt,
          type: "participant_admitted",
          participantId: participant.id,
          participantName: participant.name,
        });
      }
    }

    for (const activity of activities) {
      timeline.push({
        at: activity.createdAt,
        type: "activity_created",
        activityId: activity.id,
        data: { activityType: activity.type, title: activity.title },
      });
      for (const response of activity.responses ?? []) {
        const event = {
          at: response.createdAt,
          type: activity.type === "reaction" ? "reaction" : "activity_response",
          participantId: response.participantId,
          participantName: response.participant?.name,
          activityId: activity.id,
          data: response.answer,
        };
        timeline.push(event);
        if (activity.type === "reaction") {
          reactions.push({
            participantId: response.participantId,
            participantName: response.participant?.name,
            activityId: activity.id,
            reaction: response.answer,
            at: response.createdAt,
          });
        }
      }
    }

    for (const request of presentationRequests) {
      const participant = participants.find(
        (item) => item.id === request.participantId,
      );
      timeline.push({
        at: request.createdAt,
        type: "presentation_requested",
        participantId: request.participantId,
        participantName: participant?.name,
      });
    }

    timeline.sort((left, right) => left.at.getTime() - right.at.getTime());
    return { reactions, timeline };
  };

  private async requireSession(id: string): Promise<LiveSession> {
    const session = await this.repo.findSessionById(id);
    if (!session) throw new NotFoundError("Live introuvable.");
    return session;
  }

  private async requireSessionBySlug(slug: string): Promise<LiveSession> {
    const session = await this.repo.findSessionBySlug(slug);
    if (!session) throw new NotFoundError("Live introuvable.");
    return session;
  }

  private verifyOwner(
    session: LiveSession,
    actorId: string,
    role: UserRole,
  ): void {
    if (role !== "teacher" || session.teacherId !== actorId) {
      throw new ForbiddenError();
    }
  }

  private async requireAdmittedParticipant(
    ticket: string,
  ): Promise<LiveParticipant> {
    const participant = await this.requireParticipant(ticket);
    if (participant.status !== "admitted") {
      throw new ForbiddenError("Votre accès au live n’a pas encore été accepté.");
    }
    return participant;
  }

  private async requireParticipant(ticket: string): Promise<LiveParticipant> {
    const participant = await this.repo.findParticipantByTicketHash(
      hashToken(ticket),
    );
    if (!participant || participant.ticketExpiresAt.getTime() <= Date.now()) {
      throw new GoneError("Le ticket participant est invalide ou expiré.");
    }
    return participant;
  }

  private serializeResponse(response: ActivityResponse) {
    return {
      ...response.toSafeJSON(),
      participantName: response.participant?.name ?? null,
    };
  }
}
