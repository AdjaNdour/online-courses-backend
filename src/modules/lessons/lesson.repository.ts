import { Lesson } from "./lesson.model.js";
import type { CreateLesson, UpdateLesson } from "./lesson.types.js";
import { sequelize } from "../../database/sequelize.js";
import { Module } from "../modules/module.model.js";
import { NotFoundError } from "../../shared/errors.js";

export class LessonRepository {
  findAllByModuleId = async (moduleId: string): Promise<Lesson[]> => {
    return Lesson.findAll({
      where: { moduleId, deletedAt: null },
      order: [["position", "ASC"], ["createdAt", "ASC"]],
    });
  };

  findById = async (id: string): Promise<Lesson | null> => {
    return Lesson.findOne({ where: { id, deletedAt: null } });
  };

  insert = async (data: CreateLesson): Promise<Lesson> => {
    return sequelize.transaction(async (transaction) => {
      const module = await Module.findOne({
        where: { id: data.moduleId, deletedAt: null },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!module) {
        throw new NotFoundError("Module introuvable.");
      }

      const lastPosition = await Lesson.max("position", {
        where: { moduleId: data.moduleId, deletedAt: null },
        transaction,
      });
      const position = Number(lastPosition ?? 0) + 1;
      return Lesson.create({ ...data, position }, { transaction });
    });
  };

  update = async (
    data: Partial<UpdateLesson>,
    id: string,
  ): Promise<[number]> => {
    return Lesson.update(data, { where: { id, deletedAt: null } });
  };

  delete = async (id: string): Promise<Lesson | null> => {
    const lesson = await this.findById(id);
    if (!lesson) {
      return null;
    }

    return sequelize.transaction(async (transaction) => {
      await Module.findByPk(lesson.moduleId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      await lesson.update({ deletedAt: new Date() }, { transaction });

      const remainingLessons = await Lesson.findAll({
        where: { moduleId: lesson.moduleId, deletedAt: null },
        order: [["position", "ASC"], ["createdAt", "ASC"]],
        transaction,
      });
      for (const [index, remainingLesson] of remainingLessons.entries()) {
        const position = index + 1;
        if (remainingLesson.position !== position) {
          await remainingLesson.update({ position }, { transaction });
        }
      }

      return lesson;
    });
  };
}