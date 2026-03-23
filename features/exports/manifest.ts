import type { ExportFormat, ExportRecord, GeneratedDocument, ProjectInput } from '@/lib/types';

const extensions: Record<ExportFormat, string> = {
  docx: 'docx',
  pdf: 'pdf',
  xlsx: 'xlsx',
};

export function queueExports(project: ProjectInput, document: GeneratedDocument): ExportRecord[] {
  return (['docx', 'pdf', 'xlsx'] as const).map((format) => ({
    id: `export-${project.id}-${format}`,
    projectId: project.id,
    format,
    fileName: `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-rev-${document.revision}.${extensions[format]}`,
    revision: document.revision,
    status: 'generated',
    auditTrail: [
      {
        action: `export_generated_${format}`,
        actor: 'system',
        timestamp: new Date().toISOString(),
      },
    ],
  }));
}
