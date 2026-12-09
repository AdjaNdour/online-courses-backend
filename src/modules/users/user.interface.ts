import { CreateUserRecord, ListUsersInput, ListUsersInputMe } from "./interfaces/user.js"
import { User, UserRole } from "./user.model.js"
import { GuardedUserUpdate } from "./user.repository.js"

export interface IUserRepository {
  findById(id: string): Promise<User | null>
  findByEmail(email: string): Promise<User | null>
  create(data: CreateUserRecord): Promise<User>
  updateName(id: string, name: string): Promise<User | null>
  changeEmail(id: string, email: string): Promise<User | null>
  markEmailVerified(id: string, at: Date): Promise<User | null>
  recordLoginFailure(id: string, attempts: number, lockedUntil: Date | null): Promise<void>
  recordLoginSuccess(id: string, at: Date): Promise<User | null>
  updatePassword(id: string, passwordHash: string, at: Date): Promise<User | null>
  bumpAuthVersion(id: string): Promise<User | null>
  list(input: ListUsersInput): Promise<{ rows: User[]; count: number }>
  countActiveAdmins(): Promise<number>
  updateRole(id: string, role: UserRole): Promise<User | null>
  updateActive(id: string, isActive: boolean): Promise<User | null>
  updateRoleGuarded(id: string, role: UserRole): Promise<GuardedUserUpdate>
  updateActiveGuarded(id: string, isActive: boolean): Promise<GuardedUserUpdate>
  getAllTeacherWithCouseswithoutEnrollement(input :ListUsersInputMe ):Promise<{users:User[],count:number}>;
}