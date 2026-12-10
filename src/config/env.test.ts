import { describe, expect, it } from "vitest";
import { assertSafeProductionConfiguration, env } from "./env.js";

function productionConfiguration() {
  return {
    ...env,
    NODE_ENV: "production" as const,
    JWT_ACCESS_SECRET: "production-access-secret-".padEnd(32, "a"),
    JWT_REFRESH_SECRET: "production-refresh-secret-".padEnd(32, "b"),
    AUTH_EXPOSE_DEBUG_TOKENS: false,
    MAIL_DRIVER: "smtp" as const,
    LIVEKIT_URL: "wss://live.example.com",
    LIVEKIT_API_KEY: "production-key",
    LIVEKIT_API_SECRET: "production-secret",
  };
}

describe("production LiveKit configuration", () => {
  it("requires all LiveKit credentials", () => {
    expect(() =>
      assertSafeProductionConfiguration({
        ...productionConfiguration(),
        LIVEKIT_API_SECRET: undefined,
      }),
    ).toThrow(/LIVEKIT_URL, LIVEKIT_API_KEY et LIVEKIT_API_SECRET/);
  });

  it("rejects the local development server credentials", () => {
    expect(() =>
      assertSafeProductionConfiguration({
        ...productionConfiguration(),
        LIVEKIT_URL: "ws://127.0.0.1:7880",
        LIVEKIT_API_KEY: "devkey",
        LIVEKIT_API_SECRET: "secret",
      }),
    ).toThrow(/développement est interdite en production/);
  });
});
