import { Module } from "./module.model.js";
import { IModuleRepository } from "./module.interface.js";
import {
  createModule,
  listeModuleQuery,
  updateModule,
} from "./interfaces/module.js";
import { Op } from "sequelize";
import { sequelize } from "../../database/sequelize.js";
import { Course } from "../courses/course.model.js";
import { NotFoundError } from "../../shared/errors.js";

export class ModuleRepository implements IModuleRepository {
  findAllModulesByCourseId = async (
    courseid: string,
    input: listeModuleQuery,
  ) => {
    return await Module.findAll({
      where: {
        courseId: courseid,
        deletedAt: null,
        ...(input.search ? { title: { [Op.like]: `%${input.search}%` } } : {}),
      },
      limit: input.per_page,
      offset: (input.page - 1) * input.per_page,
      order: [["position", input.ordre ?? "ASC"]],
    });
  };

  findById = async (id: string): Promise<Module | null> => {
    const module = await Module.findOne({ where: { id, deletedAt: null } });
    return module;
  };

  insert = async (data: createModule): Promise<Module> => {
    return sequelize.transaction(async (transaction) => {
      const course = await Course.findOne({
        where: { id: data.courseId, deletedAt: null },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!course) {
        throw new NotFoundError("Cours introuvable.");
      }

      const lastPosition = await Module.max("position", {
        where: { courseId: data.courseId, deletedAt: null },
        transaction,
      });
      const position = Number(lastPosition ?? 0) + 1;
      return Module.create({ ...data, position }, { transaction });
    });
  };

  update = async (
    data: Partial<updateModule>,
    id: string,
  ): Promise<[number]> => {
    return await Module.update(data, {
      where: {
        id: id,
        deletedAt: null,
      },
    });
  };

  delete = async (id: string): Promise<Module | null> => {
    const module = await this.findById(id);

    if (!module) {
      return null;
    }

    return sequelize.transaction(async (transaction) => {
      await Course.findByPk(module.courseId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      await module.update({ deletedAt: new Date() }, { transaction });

      const remainingModules = await Module.findAll({
        where: { courseId: module.courseId, deletedAt: null },
        order: [["position", "ASC"], ["createdAt", "ASC"]],
        transaction,
      });
      for (const [index, remainingModule] of remainingModules.entries()) {
        const position = index + 1;
        if (remainingModule.position !== position) {
          await remainingModule.update({ position }, { transaction });
        }
      }

      return module;
    });
  };
}
