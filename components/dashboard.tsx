import { addComment } from '@/features/comments/thread';
import { queueExports } from '@/features/exports/manifest';
import { generateCommissioningChecklist, generateExportPayload, generateIoSummary, generatePointsList, generateSequenceOfOperations, generateStartupChecklist } from '@/features/generation/documents';
import { summarizeEquipment } from '@/features/projects/service';
import { buildReviewPacket } from '@/features/review/workflow';
import { standardsForProject } from '@/features/standards/catalog';
import { listTemplates } from '@/features/templates/library';
import { sampleCompanyAccount, sampleProject, sampleUsers } from '@/features/projects/mock-data';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ background: '#fff', borderRadius: 12, padding: 20, boxShadow: '0 1px 3px rgba(16,32,51,0.08)' }}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {children}
    </section>
  );
}

export function Dashboard(): React.JSX.Element {
  const soo = generateSequenceOfOperations(sampleProject);
  const reviewedDocument = addComment(soo, 'Riley Reviewer', 'Add smoke mode enable narrative for AHU-1.');
  const ioSummary = generateIoSummary(sampleProject);
  const points = generatePointsList(sampleProject);
  const startupChecklist = generateStartupChecklist(sampleProject);
  const commissioningChecklist = generateCommissioningChecklist(sampleProject);
  const exportPayload = generateExportPayload(sampleProject);
  const exportQueue = queueExports(sampleProject, reviewedDocument);
  const reviewPacket = buildReviewPacket(sampleProject.id, 'soo', 'Riley Reviewer', reviewedDocument);
  const standards = standardsForProject(sampleProject);
  const templates = listTemplates();
  const equipmentSummary = summarizeEquipment(sampleProject);

  return (
    <main style={{ maxWidth: 1360, margin: '0 auto', padding: 32 }}>
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 8 }}>BAS-BASE MVP Workspace</h1>
        <p style={{ margin: 0 }}>A typed BAS documentation workspace covering project setup, engineering content generation, review, and export orchestration.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        <Section title="Accounts, Users, and Roles">
          <p><strong>Company:</strong> {sampleCompanyAccount.name}</p>
          <ul>
            {sampleUsers.map((user) => (
              <li key={user.id}>{user.name} — {user.role}</li>
            ))}
          </ul>
        </Section>

        <Section title="Project and Equipment Entry">
          <ul>
            <li>Name: {sampleProject.name}</li>
            <li>Client: {sampleProject.client}</li>
            <li>Location: {sampleProject.location}</li>
            <li>Lifecycle: {sampleProject.lifecycle}</li>
            <li>Systems: {sampleProject.systems.join(', ')}</li>
          </ul>
          <strong>Equipment</strong>
          <ul>
            {equipmentSummary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Template Library">
          <ul>
            {templates.map((template) => (
              <li key={template.id}>{template.name} (rev {template.revision})</li>
            ))}
          </ul>
        </Section>

        <Section title="Standards Catalog">
          <ul>
            {standards.map((standard) => (
              <li key={standard.id}>{standard.code}: {standard.title}</li>
            ))}
          </ul>
        </Section>

        <Section title="Sequence of Operations">
          <pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{reviewedDocument.generatedText}</pre>
        </Section>

        <Section title="Points List">
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Section>

        <Section title="I/O Summary">
          <ul>
            {Object.entries(ioSummary).map(([kind, total]) => (
              <li key={kind}>{kind}: {total}</li>
            ))}
          </ul>
        </Section>

        <Section title="Startup Checklist">
          <ul>
            {startupChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Commissioning Checklist">
          <ul>
            {commissioningChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Review and Approval Workflow">
          <p><strong>Reviewer:</strong> {reviewPacket.reviewer}</p>
          <p><strong>Open issues:</strong> {reviewPacket.issuesOpen}</p>
          <ul>
            {reviewPacket.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Comments and Auditability">
          <ul>
            {reviewedDocument.comments.map((comment) => (
              <li key={comment.id}>{comment.author}: {comment.body}</li>
            ))}
          </ul>
          <p>Audit entries: {reviewedDocument.auditTrail.length}</p>
        </Section>

        <Section title="DOCX / PDF / XLSX Exports">
          <ul>
            {exportQueue.map((record) => (
              <li key={record.id}>{record.fileName} — {record.status}</li>
            ))}
          </ul>
        </Section>

        <Section title="Export Payload Preview">
          <pre style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{JSON.stringify(exportPayload, null, 2)}</pre>
        </Section>
      </div>
    </main>
  );
}
