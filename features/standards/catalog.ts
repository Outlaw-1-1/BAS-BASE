import { standardSchema } from '@/lib/schemas';
import type { ProjectInput, StandardDefinition } from '@/lib/types';

export const standardsCatalog: StandardDefinition[] = [
  {
    id: 'std-001',
    title: 'Alarm Prioritization',
    code: 'BAS-ALM-01',
    category: 'sequence',
    requirement: 'Critical life-safety and freeze alarms shall generate explicit operator notification.',
  },
  {
    id: 'std-002',
    title: 'Point Naming',
    code: 'BAS-NAME-01',
    category: 'naming',
    requirement: 'Point names shall include equipment tag, signal intent, and engineering unit when applicable.',
  },
  {
    id: 'std-003',
    title: 'Commissioning Evidence',
    code: 'BAS-CX-01',
    category: 'commissioning',
    requirement: 'Functional tests shall capture witness, date, deficiency reference, and closeout note.',
  },
];

export function listStandards(): StandardDefinition[] {
  return standardsCatalog.map((standard) => standardSchema.parse(standard));
}

export function standardsForProject(project: ProjectInput): StandardDefinition[] {
  const standards = listStandards();
  return standards.filter((standard) =>
    standard.category !== 'commissioning' || project.lifecycle !== 'planning',
  );
}
