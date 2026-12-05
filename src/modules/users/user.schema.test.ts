import { describe, expect, it } from "vitest";
import {
  createUserSchema,
  learnerLookupSchema,
} from "./user.schema.js";

describe("createUserSchema", () => {
  it("accepte un numéro de 13 chiffres sans préfixe +", () => {
    expect(
      createUserSchema.safeParse({
        name: "Awa Ndiaye",
        email: "awa@example.com",
        phone: "2217712345678",
        password: "Passer1234",
        password_confirmation: "Passer1234",
        role: "learner",
      }).success,
    ).toBe(true);
  });

  describe("learnerLookupSchema", () => {
    it("normalise l’adresse e-mail recherchée", () => {
      expect(
        learnerLookupSchema.parse({ email: "  AWA@EXAMPLE.COM " }),
      ).toEqual({ email: "awa@example.com" });
    });

    it("rejette une adresse e-mail invalide", () => {
      expect(
        learnerLookupSchema.safeParse({ email: "pas-un-email" }).success,
      ).toBe(false);
    });
  });

  it("rejette un numéro avec préfixe + ou une longueur différente", () => {
    const input = {
      name: "Awa Ndiaye",
      email: "awa@example.com",
      password: "Passer1234",
      password_confirmation: "Passer1234",
      role: "learner",
    };
    expect(
      createUserSchema.safeParse({ ...input, phone: "+2217712345678" }).success,
    ).toBe(false);
    expect(
      createUserSchema.safeParse({ ...input, phone: "221771234567" }).success,
    ).toBe(false);
  });
});
