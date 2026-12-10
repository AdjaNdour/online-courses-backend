import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { ServiceUnavailableError } from "../../shared/errors.js";

const LIVEKIT_TOKEN_TTL_SECONDS = 300;

export class LiveKitService {
  private getConfiguration() {
    const { LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET } = env;
    if (!LIVEKIT_URL || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
      throw new ServiceUnavailableError(
        "LiveKit n’est pas configuré. Définissez LIVEKIT_URL, LIVEKIT_API_KEY et LIVEKIT_API_SECRET.",
      );
    }

    return { url: LIVEKIT_URL, apiKey: LIVEKIT_API_KEY, apiSecret: LIVEKIT_API_SECRET };
  }

  async createRoom(roomName: string): Promise<void> {
    const { url, apiKey, apiSecret } = this.getConfiguration();
    const roomUrl = this.httpUrl(url);
    const token = jwt.sign(
      { video: { roomCreate: true, roomAdmin: true, room: roomName } },
      apiSecret,
      { issuer: apiKey, subject: "live-session-service", expiresIn: "5m" },
    );
    let response: Response;
    try {
      response = await fetch(
        `${roomUrl}/twirp/livekit.RoomService/CreateRoom`,
        {
          method: "POST",
          headers: {
            authorization: `Bearer ${token}`,
            "content-type": "application/json",
          },
          body: JSON.stringify({ name: roomName }),
          signal: AbortSignal.timeout(10_000),
        },
      );
    } catch {
      throw new ServiceUnavailableError("LiveKit n’est pas joignable.");
    }

    if (!response.ok) {
      throw new ServiceUnavailableError(
        `LiveKit n’a pas pu démarrer la salle (HTTP ${response.status}).`,
      );
    }
  }

  createParticipantToken(input: {
    roomName: string;
    participantId: string;
    name: string;
  }): { token: string; url: string; expiresIn: number } {
    const { url, apiKey, apiSecret } = this.getConfiguration();
    const token = jwt.sign(
      {
        name: input.name,
        video: {
          roomJoin: true,
          room: input.roomName,
          canPublish: true,
          canSubscribe: true,
          canPublishData: true,
          canPublishSources: ["microphone", "camera"],
        },
      },
      apiSecret,
      {
        issuer: apiKey,
        subject: input.participantId,
        expiresIn: LIVEKIT_TOKEN_TTL_SECONDS,
      },
    );
    return { token, url, expiresIn: LIVEKIT_TOKEN_TTL_SECONDS };
  }

  createTeacherToken(input: {
    roomName: string;
    teacherId: string;
    name: string;
  }): { token: string; url: string; expiresIn: number } {
    const { url, apiKey, apiSecret } = this.getConfiguration();
    const token = jwt.sign(
      {
        name: input.name,
        video: {
          roomJoin: true,
          room: input.roomName,
          roomAdmin: true,
          canPublish: true,
          canSubscribe: true,
          canPublishData: true,
          canPublishSources: [
            "microphone",
            "camera",
            "screen_share",
            "screen_share_audio",
          ],
        },
      },
      apiSecret,
      {
        issuer: apiKey,
        subject: input.teacherId,
        expiresIn: LIVEKIT_TOKEN_TTL_SECONDS,
      },
    );
    return { token, url, expiresIn: LIVEKIT_TOKEN_TTL_SECONDS };
  }

  private httpUrl(url: string): string {
    const httpUrl = url.replace(/^wss:/, "https:").replace(/^ws:/, "http:");
    return httpUrl.replace(/\/+$/, "");
  }
}
