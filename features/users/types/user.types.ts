export type UserRole = 'ADMIN' | 'STAFF'

export interface AppUser {
  id:        string
  name:      string
  email:     string
  role:      UserRole
  isActive:  boolean
  createdAt: string
}

export interface UserFormData {
  name:  string
  email: string
  role:  UserRole
}

export type UserFormErrors = Partial<Record<keyof UserFormData, string>>

/** Role-based UI permissions */
export const ROLE_PERMISSIONS: Record<UserRole, { label: string; color: string }> = {
  ADMIN: { label: 'Admin',  color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  STAFF: { label: 'Staff',  color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
}
