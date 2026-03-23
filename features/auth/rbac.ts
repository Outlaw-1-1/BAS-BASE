import type { AppUser, UserRole } from '@/lib/types';

const permissions: Record<UserRole, string[]> = {
  admin: ['projects:create', 'projects:update', 'templates:manage', 'standards:manage', 'approvals:approve', 'exports:generate'],
  engineer: ['projects:create', 'projects:update', 'exports:generate'],
  reviewer: ['projects:update', 'approvals:approve', 'exports:generate'],
  read_only: [],
};

export function can(user: AppUser, permission: string): boolean {
  return permissions[user.role].includes(permission);
}

export function assertCan(user: AppUser, permission: string): void {
  if (!can(user, permission)) {
    throw new Error(`${user.role} cannot perform ${permission}.`);
  }
}
