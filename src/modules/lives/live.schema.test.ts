import { describe, expect, it } from "vitest";
import {
  createActivityResponseSchema,
  createLiveSessionSchema,
  joinLiveSchema,
} from "./live.schema.js";

describe("Live schemas", () => {
  it("n’accepte plus de données d’identité fournies par le client pour une demande live", () => {
    expect(joinLiveSchema.parse({})).toEqual({});

    expect(
      createActivityResponseSchema.parse({
        ticket: "x".repeat(32),
        answer: { option: "a" },
      }).answer,
    ).toEqual({ option: "a" });
  });

  it("convertit la date planifiée en Date et rejette une durée invalide", () => {
    const data = createLiveSessionSchema.parse({
      title: "Cours en direct",
      scheduledAt: "2026-12-01T10:00:00.000Z",
      durationMinutes: 45,
    });
    expect(data.scheduledAt).toBeInstanceOf(Date);
    expect(
      createLiveSessionSchema.safeParse({
        title: "Cours en direct",
        scheduledAt: "2026-12-01T10:00:00.000Z",
        durationMinutes: 0,
      }).success,
    ).toBe(false);
  });
});
