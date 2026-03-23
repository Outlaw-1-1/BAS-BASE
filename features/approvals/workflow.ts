import { approvalActionSchema } from '@/lib/schemas';
import type { ApprovalActionInput, ApprovalStatus, AuditEntry, GeneratedDocument } from '@/lib/types';

const allowedTransitions: Record<ApprovalStatus, ApprovalStatus[]> = {
  draft: ['in_review'],
  in_review: ['approved', 'rejected'],
  approved: ['draft'],
  rejected: ['draft', 'in_review'],
};

function assertRoleCanTransition(action: ApprovalActionInput): void {
  if (action.actorRole === 'read_only') {
    throw new Error('Read only users cannot transition approvals.');
  }

  if (action.status === 'approved' && !['reviewer', 'admin'].includes(action.actorRole)) {
    throw new Error('Only reviewers or admins can approve records.');
  }
}

export function transitionApproval(document: GeneratedDocument, action: ApprovalActionInput): GeneratedDocument {
  const parsedAction = approvalActionSchema.parse(action);
  assertRoleCanTransition(parsedAction);

  if (!allowedTransitions[document.status].includes(parsedAction.status)) {
    throw new Error(`Invalid approval transition from ${document.status} to ${parsedAction.status}.`);
  }

  const auditEntry: AuditEntry = {
    action: `status_changed_to_${parsedAction.status}`,
    actor: parsedAction.actorName,
    timestamp: new Date().toISOString(),
    note: parsedAction.note,
  };

  return {
    ...document,
    status: parsedAction.status,
    revision: parsedAction.status === 'draft' && document.status !== 'draft' ? document.revision + 1 : document.revision,
    auditTrail: [...document.auditTrail, auditEntry],
  };
}
