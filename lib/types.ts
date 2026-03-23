export type UserRole = 'admin' | 'engineer' | 'reviewer' | 'read_only';
export type ApprovalStatus = 'draft' | 'in_review' | 'approved' | 'rejected';
export type ProjectLifecycle = 'planning' | 'design' | 'review' | 'issued';
export type PointKind = 'AI' | 'AO' | 'BI' | 'BO';
export type ExportFormat = 'docx' | 'pdf' | 'xlsx';

export interface CompanyAccount {
  id: string;
  name: string;
  slug: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyAccountId: string;
}

export interface EquipmentPoint {
  id: string;
  name: string;
  kind: PointKind;
  required: boolean;
}

export interface EquipmentInput {
  id: string;
  name: string;
  type: 'ahu' | 'rtu' | 'chiller' | 'boiler' | 'pump';
  quantity: number;
  points: EquipmentPoint[];
}

export interface ProjectInput {
  id: string;
  companyAccountId: string;
  name: string;
  client: string;
  location: string;
  lifecycle: ProjectLifecycle;
  revision: number;
  status: ApprovalStatus;
  systems: string[];
  equipment: EquipmentInput[];
}

export interface AuditEntry {
  action: string;
  actor: string;
  timestamp: string;
  note?: string;
}

export interface CommentEntry {
  id: string;
  documentKey: string;
  author: string;
  body: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface TemplateDefinition {
  id: string;
  name: string;
  discipline: 'controls' | 'mechanical' | 'commissioning';
  sections: string[];
  revision: number;
  status: 'active' | 'draft';
}

export interface StandardDefinition {
  id: string;
  title: string;
  code: string;
  category: 'sequence' | 'points' | 'commissioning' | 'naming';
  requirement: string;
}

export interface GeneratedDocument {
  generatedText: string;
  editedText: string;
  revision: number;
  status: ApprovalStatus;
  auditTrail: AuditEntry[];
  comments: CommentEntry[];
}

export interface ApprovalActionInput {
  status: ApprovalStatus;
  actorRole: UserRole;
  actorName: string;
  note?: string;
}

export interface ReviewPacket {
  id: string;
  projectId: string;
  documentKey: string;
  reviewer: string;
  checklist: string[];
  issuesOpen: number;
  status: ApprovalStatus;
}

export interface ExportRecord {
  id: string;
  projectId: string;
  format: ExportFormat;
  fileName: string;
  revision: number;
  status: 'queued' | 'generated';
  auditTrail: AuditEntry[];
}
