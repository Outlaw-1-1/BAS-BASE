import type { CommentEntry, GeneratedDocument } from '@/lib/types';

export function addComment(document: GeneratedDocument, author: string, body: string): GeneratedDocument {
  const comment: CommentEntry = {
    id: `comment-${document.comments.length + 1}`,
    documentKey: `revision-${document.revision}`,
    author,
    body,
    createdAt: new Date().toISOString(),
  };

  return {
    ...document,
    comments: [...document.comments, comment],
  };
}

export function resolveComment(document: GeneratedDocument, commentId: string): GeneratedDocument {
  return {
    ...document,
    comments: document.comments.map((comment) =>
      comment.id === commentId ? { ...comment, resolvedAt: new Date().toISOString() } : comment,
    ),
  };
}
