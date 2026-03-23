import { standardsForProject } from '@/features/standards/catalog';
import { selectTemplatesForProject } from '@/features/templates/library';
import { projectSchema } from '@/lib/schemas';
import type { GeneratedDocument, PointKind, ProjectInput } from '@/lib/types';

const kindLabels: Record<PointKind, string> = {
  AI: 'Analog Input',
  AO: 'Analog Output',
  BI: 'Binary Input',
  BO: 'Binary Output',
};

export function generateSequenceOfOperations(project: ProjectInput): GeneratedDocument {
  const parsed = projectSchema.parse(project);
  const applicableStandards = standardsForProject(parsed).map((standard) => standard.code).join(', ');
  const templateNames = selectTemplatesForProject(parsed).map((template) => template.name).join(', ');

  const equipmentSteps = parsed.equipment
    .map(
      (equipment: ProjectInput["equipment"][number], index: number) =>
        `${index + 1}. ${equipment.name}: Enable ${equipment.type.toUpperCase()} control with monitoring for ${equipment.points
          .filter((point: ProjectInput["equipment"][number]["points"][number]) => point.required)
          .map((point: ProjectInput["equipment"][number]["points"][number]) => point.name)
          .join(', ')}.`,
    )
    .join('\n');

  const generatedText = [
    `Project ${parsed.name} for ${parsed.client} at ${parsed.location}.`,
    `Lifecycle: ${parsed.lifecycle}. Controlled systems: ${parsed.systems.join(', ')}.`,
    `Templates applied: ${templateNames}. Standards referenced: ${applicableStandards}.`,
    equipmentSteps,
  ].join('\n');

  return {
    generatedText,
    editedText: generatedText,
    revision: parsed.revision,
    status: parsed.status,
    comments: [],
    auditTrail: [
      {
        action: 'generated_sequence_of_operations',
        actor: 'system',
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

export function generatePointsList(project: ProjectInput): string[] {
  const parsed = projectSchema.parse(project);
  return parsed.equipment.flatMap((equipment: ProjectInput["equipment"][number]) =>
    equipment.points.map(
      (point: ProjectInput["equipment"][number]["points"][number]) => `${equipment.name},${point.name},${kindLabels[point.kind]},${point.required ? 'Required' : 'Optional'}`,
    ),
  );
}

export function generateIoSummary(project: ProjectInput): Record<PointKind, number> {
  const parsed = projectSchema.parse(project);
  return parsed.equipment.reduce<Record<PointKind, number>>(
    (summary: Record<PointKind, number>, equipment: ProjectInput["equipment"][number]) => {
      for (const point of equipment.points) {
        summary[point.kind] += equipment.quantity;
      }
      return summary;
    },
    { AI: 0, AO: 0, BI: 0, BO: 0 },
  );
}

export function generateStartupChecklist(project: ProjectInput): string[] {
  const parsed = projectSchema.parse(project);
  return parsed.equipment.flatMap((equipment: ProjectInput["equipment"][number]) => [
    `Verify ${equipment.name} power and safeties are available.`,
    `Confirm ${equipment.name} points are mapped and trended.`,
    `Command ${equipment.name} through occupied and unoccupied sequences.`,
  ]);
}

export function generateCommissioningChecklist(project: ProjectInput): string[] {
  const parsed = projectSchema.parse(project);
  return parsed.equipment.flatMap((equipment: ProjectInput["equipment"][number]) => [
    `Witness functional performance test for ${equipment.name}.`,
    `Validate alarms, interlocks, and reset strategies for ${equipment.name}.`,
    `Record deficiencies and closeout comments for ${equipment.name}.`,
  ]);
}

export function generateExportPayload(project: ProjectInput): Record<string, unknown> {
  return {
    project: projectSchema.parse(project),
    templates: selectTemplatesForProject(project),
    standards: standardsForProject(project),
    soo: generateSequenceOfOperations(project),
    points: generatePointsList(project),
    ioSummary: generateIoSummary(project),
    startupChecklist: generateStartupChecklist(project),
    commissioningChecklist: generateCommissioningChecklist(project),
    exportedAt: new Date().toISOString(),
  };
}
