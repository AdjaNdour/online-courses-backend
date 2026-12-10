import { describe, expect, it, vi } from "vitest";
import { ForbiddenError } from "../../shared/errors.js";
import { hashToken } from "../../shared/token.js";
import type { LiveParticipant } from "./live-participant.model.js";
import type { LiveSession } from "./live-session.model.js";
import type { LiveRepository } from "./live.repository.js";
import { LiveService } from "./live.service.js";
import type { LiveKitService } from "./livekit.service.js";
import type { ICourseRepository } from "../courses/courseRepository.interface.js";
import type { IEnrollmentRepository } from "../enrollment/enrollmentRepository.interface.js";
import type { IUserRepository } from "../users/user.interface.js";

const sessionData = {
  id: "session-id",
  courseId: null,
  teacherId: "teacher-id",
  title: "Cours en direct",
  slug: "public-slug",
  scheduledAt: new Date("2026-12-01T10:00:00.000Z"),
  durationMinutes: 45,
  status: "live" as const,
  roomName: "live-room",
  startedAt: new Date("2026-12-01T10:00:00.000Z"),
  endedAt: null,
  createdAt: new Date("2026-11-29T10:00:00.000Z"),
  updatedAt: new Date("2026-11-29T10:00:00.000Z"),
  deletedAt: null,
};

function fakeSession(
  overrides: Partial<Pick<LiveSession, "courseId" | "status">> = {},
): LiveSession {
  const data = { ...sessionData, ...overrides };
  return {
    ...data,
    toSafeJSON: () => ({ ...data }),
  } as unknown as LiveSession;
}

function fakeParticipant(overrides: Partial<LiveParticipant> = {}): LiveParticipant {
  const data = {
    id: "participant-id",
    liveSessionId: sessionData.id,
    name: "Awa Ndiaye",
    email: "awa@example.com",
    status: "admitted" as const,
    ticketHash: "ticket-hash",
    ticketExpiresAt: new Date(Date.now() + 60_000),
    admittedAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
  return {
    ...data,
    toSafeJSON: () => ({ id: data.id, status: data.status }),
  } as LiveParticipant;
}

describe("LiveService", () => {
  it("refuse à un administrateur de planifier un live", async () => {
    const service = new LiveService(
      {} as LiveRepository,
      {} as ICourseRepository,
      {} as LiveKitService,
      {} as IEnrollmentRepository,
      {} as IUserRepository,
    );

    await expect(
      service.createSession(
        {
          title: "Cours en direct",
          scheduledAt: new Date(),
          durationMinutes: 45,
        },
        "admin-id",
        "admin",
      ),
    ).rejects.toBeInstanceOf(ForbiddenError);
  });

  it("fournit au professeur un jeton LiveKit après le démarrage", async () => {
    const session = fakeSession();
    const createTeacherToken = vi.fn().mockReturnValue({
      token: "teacher-token",
      url: "wss://live.example.test",
      expiresIn: 300,
    });
    const repo = {
      findSessionById: vi.fn().mockResolvedValue(session),
    } as unknown as LiveRepository;
    const service = new LiveService(
      repo,
      {} as ICourseRepository,
      { createTeacherToken } as unknown as LiveKitService,
      {} as IEnrollmentRepository,
      {} as IUserRepository,
    );

    const result = await service.startSession(
      session.id,
      session.teacherId,
      "teacher",
    );

    expect(createTeacherToken).toHaveBeenCalledWith({
      roomName: session.roomName,
      teacherId: session.teacherId,
      name: "Professeur",
    });
    expect(result.token).toBe("teacher-token");
    expect(result.status).toBe("live");
  });

  it("ne rend pas un ticket participant utilisable avant admission", async () => {
    const participant = fakeParticipant({ status: "waiting" });
    const repo = {
      findParticipantByTicketHash: vi.fn().mockResolvedValue(participant),
    } as unknown as LiveRepository;
    const service = new LiveService(
      repo,
      {} as ICourseRepository,
      {} as LiveKitService,
      {} as IEnrollmentRepository,
      {} as IUserRepository,
    );

    await expect(
      service.exchangeParticipantTicket("raw-participant-ticket"),
    ).rejects.toBeInstanceOf(ForbiddenError);
  });

  it("échange le ticket admis contre un jeton pour la salle associée", async () => {
    const participant = fakeParticipant();
    const createParticipantToken = vi.fn().mockReturnValue({
      token: "livekit-token",
      url: "wss://live.example.test",
      expiresIn: 300,
    });
    const repo = {
      findParticipantByTicketHash: vi.fn().mockResolvedValue(participant),
      findSessionById: vi.fn().mockResolvedValue(fakeSession()),
    } as unknown as LiveRepository;
    const service = new LiveService(
      repo,
      {} as ICourseRepository,
      { createParticipantToken } as unknown as LiveKitService,
      {} as IEnrollmentRepository,
      {} as IUserRepository,
    );

    const result = await service.exchangeParticipantTicket(
      "raw-participant-ticket",
    );

    expect(repo.findParticipantByTicketHash).toHaveBeenCalledWith(
      hashToken("raw-participant-ticket"),
    );
    expect(createParticipantToken).toHaveBeenCalledWith({
      roomName: sessionData.roomName,
      participantId: participant.id,
      name: participant.name,
    });
    expect(result.token).toBe("livekit-token");
  });

  it("crée une demande d’accès avec l’identité du compte, pas celle du client", async () => {
    const session = fakeSession({
      courseId: "course-id",
      status: "scheduled",
    });
    const createParticipant = vi.fn().mockImplementation((data) =>
      fakeParticipant({
        ...data,
        status: data.status ?? "waiting",
        admittedAt: data.admittedAt ?? null,
      }),
    );
    const repo = {
      findSessionBySlug: vi.fn().mockResolvedValue(session),
      findParticipantBySessionAndEmail: vi.fn().mockResolvedValue(null),
      createParticipant,
    } as unknown as LiveRepository;
    const enrollments = {
      findByCourseAndLearner: vi.fn().mockResolvedValue(null),
    } as unknown as IEnrollmentRepository;
    const users = {
      findById: vi.fn().mockResolvedValue({
        name: "Awa Ndiaye",
        email: "awa@example.com",
        isActive: true,
      }),
    } as unknown as IUserRepository;
    const service = new LiveService(
      repo,
      {} as ICourseRepository,
      {} as LiveKitService,
      enrollments,
      users,
    );

    const result = await service.joinPublic(
      session.slug,
      "learner-id",
      "learner",
    );

    expect(createParticipant).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Awa Ndiaye",
        email: "awa@example.com",
        status: "waiting",
      }),
    );
    expect(result.participant.status).toBe("waiting");
    expect(result.ticket).toEqual(expect.any(String));
  });

  it("laisse un apprenant inscrit entrer directement dans le live", async () => {
    const session = fakeSession({ courseId: "course-id" });
    const createParticipantToken = vi.fn().mockReturnValue({
      token: "learner-token",
      url: "wss://live.example.test",
      expiresIn: 300,
    });
    const service = new LiveService(
      { findSessionById: vi.fn().mockResolvedValue(session) } as unknown as LiveRepository,
      {} as ICourseRepository,
      { createParticipantToken } as unknown as LiveKitService,
      {
        findByCourseAndLearner: vi.fn().mockResolvedValue({ id: "enrollment" }),
      } as unknown as IEnrollmentRepository,
      {
        findById: vi.fn().mockResolvedValue({
          name: "Awa Ndiaye",
          isActive: true,
        }),
      } as unknown as IUserRepository,
    );

    const result = await service.joinEnrolled(
      session.id,
      "learner-id",
      "learner",
    );

    expect(result.credentials?.token).toBe("learner-token");
    expect(createParticipantToken).toHaveBeenCalledWith({
      roomName: session.roomName,
      participantId: "learner-id",
      name: "Awa Ndiaye",
    });
  });
});
