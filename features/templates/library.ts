import { templateSchema } from '@/lib/schemas';
import type { ProjectInput, TemplateDefinition } from '@/lib/types';

export const templateLibrary: TemplateDefinition[] = [
  {
    id: 'tmpl-soo-v1',
    name: 'Standard SOO Template',
    discipline: 'controls',
    sections: ['Intent', 'Enable Conditions', 'Occupied Mode', 'Alarm Response'],
    revision: 1,
    status: 'active',
  },
  {
    id: 'tmpl-cx-v1',
    name: 'Commissioning Checklist Template',
    discipline: 'commissioning',
    sections: ['Pre-functional', 'Functional', 'Deficiencies'],
    revision: 1,
    status: 'active',
  },
];

export function listTemplates(): TemplateDefinition[] {
  return templateLibrary.map((template) => templateSchema.parse(template));
}

export function selectTemplatesForProject(project: ProjectInput): TemplateDefinition[] {
  const templates = listTemplates();
  return templates.filter((template) =>
    template.discipline === 'controls' || (template.discipline === 'commissioning' && project.systems.length > 0),
  );
}
