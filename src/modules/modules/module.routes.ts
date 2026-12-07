
import { Router } from "express";
import { authenticate, authorize } from "../../middlewares/authenticate.js";
import { ModuleController } from "./module.controller.js";
import { asyncHandler } from "../../shared/async-handler.js";
import { validateBody, validateParams, validateQuery } from "../../middlewares/validate.js";
import {courseIdParamsSchema,createModuleSchema,listeModuleParams,moduleIdParamsSchema,updateModuleSchema} from "./module.schema.js";

export const moduleRoute = Router();

moduleRoute.get("/courses/:courseId/modules/",authenticate,authorize("teacher"),validateQuery(listeModuleParams),validateParams(courseIdParamsSchema),asyncHandler(ModuleController.getAllModulesByCourseId));
moduleRoute.post("/courses/:courseId/modules/",authenticate,authorize("teacher"),validateParams(courseIdParamsSchema),validateBody(createModuleSchema),asyncHandler(ModuleController.create));
moduleRoute.get("/courses/:courseId/modules/:id",authenticate,authorize("teacher"),validateParams(moduleIdParamsSchema),asyncHandler(ModuleController.getById));
moduleRoute.patch("/courses/:courseId/modules/:id",authenticate,authorize("teacher"),validateParams(moduleIdParamsSchema),validateBody(updateModuleSchema),asyncHandler(ModuleController.update));
moduleRoute.delete("/courses/:courseId/modules/:id",authenticate,authorize("teacher"),validateParams(moduleIdParamsSchema),asyncHandler(ModuleController.delete));
