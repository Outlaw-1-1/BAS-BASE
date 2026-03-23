import type { GeneratedDocument, ReviewPacket } from '@/lib/types';

export function buildReviewPacket(projectId: string, documentKey: string, reviewer: string, document: GeneratedDocument): ReviewPacket {
  const unresolvedIssues = document.comments.filter((comment) => !comment.resolvedAt).length;

  return {
    id: `review-${projectId}-${documentKey}`,
    projectId,
    documentKey,
    reviewer,
    checklist: [
      'Verify standards coverage.',
      'Confirm all required points and safeties are present.',
      'Validate export metadata and revision.',
    ],
    issuesOpen: unresolvedIssues,
    status: document.status,
  };
}
