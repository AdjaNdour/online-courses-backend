import { UserRole } from "../user.model.js"

export interface CreateUserRecord {
  name: string
  email: string
  phone: string
  passwordHash: string
  role?: UserRole
  isActive?: boolean
  emailVerifiedAt?: Date | null
}

export interface ListUsersInput {
  page: number
  perPage: number
  role?: UserRole
  search?: string
  isActive?: boolean
  isVerified?: boolean
}

export interface ListUsersInputMe {
  page: number
  per_page: number
  search?: string

}