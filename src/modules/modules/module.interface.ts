import {
  createModule,
  inputModule,
  listeModuleQuery,
  updateModule,
} from "./interfaces/module.js";
import { Module } from "./module.model.js";

export interface IModuleRepository {
  findAllModulesByCourseId(id: string,input: listeModuleQuery): Promise<Module[]>;
  findById(id: string): Promise<Module | null>;
  insert(data: createModule): Promise<Module>;
  update(data: Partial<updateModule>, id: string): Promise<[number]>;
  delete(id: string): Promise<Module | null>;
}
