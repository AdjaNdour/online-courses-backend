import type { LiveActivityType } from "./live-activity.model.js";
import type { JsonValue } from "./activity-response.model.js";

export interface CreateLiveSessionInput {
  courseId?: string;
  title: string;
  scheduledAt: Date;
  durationMinutes: number;
}

export interface CreateLiveSessionRecord extends CreateLiveSessionInput {
  teacherId: string;
  slug: string;
  roomName: string;
}

export interface CreateLiveActivityInput {
  type: LiveActivityType;
  title: string;
  payload: Record<string, unknown>;
}

export interface CreateActivityResponseInput {
  ticket: string;
  answer: JsonValue;
}
