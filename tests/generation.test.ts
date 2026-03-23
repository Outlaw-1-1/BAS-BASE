import { describe, expect, it } from 'vitest';

import { assertCan, can } from '@/features/auth/rbac';
import { addComment, resolveComment } from '@/features/comments/thread';
import { queueExports } from '@/features/exports/manifest';
import { transitionApproval } from '@/features/approvals/workflow';
import { generateCommissioningChecklist, generateExportPayload, generateIoSummary, generatePointsList, generateSequenceOfOperations, generateStartupChecklist } from '@/features/generation/documents';
import { sampleProject, sampleUsers } from '@/features/projects/mock-data';
import { createProject, summarizeEquipment, updateProject } from '@/features/projects/service';
import { buildReviewPacket } from '@/features/review/workflow';
import { listStandards } from '@/features/standards/catalog';
import { listTemplates, selectTemplatesForProject } from '@/features/templates/library';

describe('document generation workflows', () => {
  it('generates a sequence of operations with system, template, and standards details', () => {
    const soo = generateSequenceOfOperations(sampleProject);

    expect(soo.generatedText).toContain('Central Utility Plant Upgrade');
    expect(soo.generatedText).toContain('Standard SOO Template');
    expect(soo.generatedText).toContain('BAS-ALM-01');
    expect(soo.auditTrail).toHaveLength(1);
  });

  it('builds a points list and I/O summary', () => {
    const points = generatePointsList(sampleProject);
    const ioSummary = generateIoSummary(sampleProject);

    expect(points).toHaveLength(7);
    expect(ioSummary).toEqual({ AI: 3, AO: 1, BI: 3, BO: 3 });
  });

  it('builds startup, commissioning, and export payload artifacts', () => {
    const startup = generateStartupChecklist(sampleProject);
    const commissioning = generateCommissioningChecklist(sampleProject);
    const payload = generateExportPayload(sampleProject);

    expect(startup).toHaveLength(6);
    expect(commissioning).toHaveLength(6);
    expect(payload).toHaveProperty('templates');
    expect(payload).toHaveProperty('standards');
    expect(payload).toHaveProperty('ioSummary');
  });
});

describe('approval, review, and comment workflow guardrails', () => {
  it('allows reviewers to approve records and appends audit history', () => {
    const soo = generateSequenceOfOperations(sampleProject);
    const submitted = transitionApproval(soo, {
      status: 'approved',
      actorRole: 'reviewer',
      actorName: 'Dana Reviewer',
      note: 'Reviewed for release',
    });

    expect(submitted.status).toBe('approved');
    expect(submitted.auditTrail.at(-1)?.actor).toBe('Dana Reviewer');
  });

  it('tracks comments and review packet issue counts', () => {
    const soo = generateSequenceOfOperations(sampleProject);
    const withComment = addComment(soo, 'Riley Reviewer', 'Need additional freeze alarm narrative.');
    const resolved = resolveComment(withComment, 'comment-1');
    const reviewPacket = buildReviewPacket(sampleProject.id, 'soo', 'Riley Reviewer', resolved);

    expect(withComment.comments).toHaveLength(1);
    expect(resolved.comments[0]?.resolvedAt).toBeTruthy();
    expect(reviewPacket.issuesOpen).toBe(0);
  });

  it('rejects invalid approval role usage', () => {
    const soo = generateSequenceOfOperations({ ...sampleProject, status: 'in_review' });

    expect(() =>
      transitionApproval(soo, {
        status: 'approved',
        actorRole: 'engineer',
        actorName: 'Eddie Engineer',
      }),
    ).toThrow(/Only reviewers or admins/);
  });
});

describe('project setup, templates, standards, RBAC, and exports', () => {
  it('supports project creation/update with role checks', () => {
    const created = createProject(sampleUsers[1], sampleProject);
    const updated = updateProject(sampleUsers[0], created, { revision: 3, lifecycle: 'issued' });

    expect(updated.revision).toBe(3);
    expect(updated.lifecycle).toBe('issued');
    expect(summarizeEquipment(updated)).toHaveLength(2);
  });

  it('exposes template and standard libraries for project workflows', () => {
    expect(listTemplates().length).toBe(2);
    expect(selectTemplatesForProject(sampleProject).length).toBe(2);
    expect(listStandards().length).toBe(3);
  });

  it('enforces RBAC and generates DOCX/PDF/XLSX export records', () => {
    const engineer = sampleUsers[1];
    const readOnly = sampleUsers[3];
    const soo = generateSequenceOfOperations(sampleProject);
    const exports = queueExports(sampleProject, soo);

    expect(can(engineer, 'exports:generate')).toBe(true);
    expect(() => assertCan(readOnly, 'projects:update')).toThrow(/read_only cannot perform projects:update/);
    expect(exports).toHaveLength(3);
    expect(exports.map((record) => record.format)).toEqual(['docx', 'pdf', 'xlsx']);
  });
});
