import { projectSchema } from '@/lib/schemas';
import type { AppUser, ProjectInput } from '@/lib/types';
import { assertCan } from '@/features/auth/rbac';

export function createProject(user: AppUser, input: ProjectInput): ProjectInput {
  assertCan(user, 'projects:create');
  return projectSchema.parse(input);
}

export function updateProject(user: AppUser, project: ProjectInput, patch: Partial<ProjectInput>): ProjectInput {
  assertCan(user, 'projects:update');
  return projectSchema.parse({ ...project, ...patch });
}

export function summarizeEquipment(project: ProjectInput): string[] {
  return project.equipment.map((equipment) => `${equipment.name} (${equipment.type}) x${equipment.quantity}`);
}
