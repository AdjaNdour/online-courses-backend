import type { Request, Response } from "express";
import { afterEach, describe, expect, it, vi } from "vitest";
import { UserController } from "./user.controller.js";
import { UserService } from "./user.service.js";

function controllerResponse(): Response {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
    getHeader: vi.fn().mockReturnValue("request-id"),
  } as unknown as Response;
}

afterEach(() => vi.restoreAllMocks());

describe("UserController.create", () => {
  it("renvoie le nouvel utilisateur avec le statut 201", async () => {
    const createUser = vi
      .spyOn(UserService.prototype, "create")
      .mockResolvedValue({ id: "user-id" } as never);
    const response = controllerResponse();
    const request = {
      validated: {
        body: {
          name: "Awa Ndiaye",
          email: "awa@example.com",
          phone: "2217712345678",
          password: "Passer1234",
          password_confirmation: "Passer1234",
          role: "learner",
          is_active: true,
          email_verified: false,
        },
      },
      auth: { userId: "admin-id" },
    } as unknown as Request;

    await UserController.create(request, response);

    expect(createUser).toHaveBeenCalledWith(
      "admin-id",
      expect.objectContaining({ phone: "2217712345678" }),
    );
    expect(response.status).toHaveBeenCalledWith(201);
  });
});
