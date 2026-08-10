/**
 * Shared domain model for the whole prototype (04_SHARED_COMPONENTS_AND_DOMAIN_MODEL.md).
 *
 * Modules reference these types — they must never redefine a customer, user or
 * WhatsApp number locally. Only entities needed by the global shell are given
 * mock records today; the remaining types exist so later modules extend rather
 * than reinvent them.
 */

export type ModuleKey =
  | 'dashboard'
  | 'contacts'
  | 'inbox'
  | 'calling'
  | 'templates'
  | 'campaigns'
  | 'automation'
  | 'catalogue-orders'
  | 'team-access'
  | 'ai-assistance'
  | 'reports'
  | 'settings'
  | 'billing';

/** Coarse role model driving what the shell exposes. Refined per module later. */
export type RoleKey = 'owner' | 'manager' | 'agent';

export interface Branch {
  id: string;
  name: string;
  city: string;
}

export type WhatsAppConnectionStatus = 'connected' | 'degraded' | 'disconnected';
export type WhatsAppQualityRating = 'high' | 'medium' | 'low' | 'unrated';

export interface WhatsAppNumber {
  id: string;
  displayNumber: string;
  displayName: string;
  brand: string;
  branchId: string;
  department: string;
  connectionStatus: WhatsAppConnectionStatus;
  qualityRating: WhatsAppQualityRating;
  messagingLimit: string;
  /** Roles allowed to select this number in the scope bar. */
  permittedRoles: RoleKey[];
}

export interface Workspace {
  id: string;
  name: string;
  legalName: string;
  plan: 'starter' | 'growth' | 'enterprise';
  enabledModules: ModuleKey[];
  branchIds: string[];
  whatsappNumberIds: string[];
}

export type UserAvailability = 'available' | 'busy' | 'away' | 'offline';

export interface User {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: RoleKey;
  roleLabel: string;
  teamId: string;
  branchId: string;
  permittedWhatsAppNumberIds: string[];
  availability: UserAvailability;
}

export interface Team {
  id: string;
  name: string;
  branchId: string;
}

export type ContactStage = 'new' | 'engaged' | 'qualified' | 'customer' | 'dormant';
export type ConsentState = 'opted-in' | 'opted-out' | 'pending';
export type SalesTier = 'platinum' | 'gold' | 'silver' | 'standard';

export interface Contact {
  id: string;
  name: string;
  company: string | null;
  /** E.164 normalised mobile — the canonical WhatsApp identity key. */
  mobile: string;
  email: string | null;
  city: string;
  ownerId: string;
  stage: ContactStage;
  tags: string[];
  source: string;
  consent: ConsentState;
  salesTier: SalesTier;
  branchId: string;
  primaryWhatsAppNumberId: string;
  createdAt: string;
  lastActivityAt: string;
}

/* ------------------------------------------------------------------------- */
/* Types declared for cross-module coherence. Mock records arrive with their  */
/* owning module's batch — do not populate them speculatively.                */
/* ------------------------------------------------------------------------- */

export type ConversationStatus = 'open' | 'pending' | 'resolved';

export interface Conversation {
  id: string;
  contactId: string;
  whatsappNumberId: string;
  assigneeId: string | null;
  status: ConversationStatus;
  unreadCount: number;
  replyStatus: 'awaiting-customer' | 'awaiting-agent' | 'none';
  responseWindowState: 'open' | 'closing-soon' | 'expired';
  lastMessageAt: string;
}

export interface CallTask {
  id: string;
  contactId: string;
  assigneeId: string | null;
  dueAt: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'missed';
  outcome: string | null;
  priority: 'low' | 'medium' | 'high';
}

export interface Template {
  id: string;
  name: string;
  category: 'marketing' | 'utility' | 'authentication';
  language: string;
  approvalStatus: 'draft' | 'pending' | 'approved' | 'rejected' | 'paused';
  structure: { header?: string; body: string; footer?: string; buttons?: string[] };
}

/**
 * Company entity kept separate from Contact per prototype default 2.2: a
 * Contact may reference a Company and be flagged its primary contact.
 */
export interface Company {
  id: string;
  name: string;
  city: string;
  segment: string;
  branchId: string;
  primaryContactId: string | null;
}

/** Boolean joiner for adjacent conditions inside a group. */
export type ConditionJoiner = 'and' | 'or';

/** Field-appropriate operators used by the Segment Builder (CON-S06). */
export type ConditionOperator =
  | 'is'
  | 'is-not'
  | 'contains'
  | 'does-not-contain'
  | 'starts-with'
  | 'is-empty'
  | 'has-any-value'
  | 'greater-than'
  | 'less-than'
  | 'in-last-days';

export interface SegmentCondition {
  id: string;
  field: string;
  operator: ConditionOperator;
  value: string;
}

export interface SegmentConditionGroup {
  id: string;
  /** How conditions combine inside this group. */
  joiner: ConditionJoiner;
  conditions: SegmentCondition[];
}

export interface Segment {
  id: string;
  name: string;
  description?: string;
  type: 'dynamic' | 'snapshot';
  scope: { branchId?: string; whatsappNumberId?: string };
  /** Human-readable one-line summaries of the conditions (list/detail views). */
  conditions: string[];
  /** Structured groups joined by `groupJoiner` (builder + live match count). */
  conditionGroups?: SegmentConditionGroup[];
  groupJoiner?: ConditionJoiner;
  count: number;
  ownerId: string;
  updatedAt: string;
  usedByCampaignIds: string[];
}

export type ImportMethod = 'csv' | 'intelligent' | 'google' | 'mobile' | 'vcf';

export type ImportJobStatus =
  | 'queued'
  | 'processing'
  | 'completed'
  | 'partial-success'
  | 'failed';

export interface ImportJob {
  id: string;
  method: ImportMethod;
  fileName: string | null;
  status: ImportJobStatus;
  startedByUserId: string;
  branchId: string;
  sourceTag: string;
  duplicatePolicy: 'skip' | 'update' | 'create';
  createdAt: string;
  counts: { added: number; updated: number; skipped: number; rejected: number; total: number };
}

export type ActivityKind =
  | 'whatsapp'
  | 'call'
  | 'note'
  | 'stage-change'
  | 'assignment'
  | 'consent'
  | 'order'
  | 'import'
  | 'system';

export interface ActivityItem {
  id: string;
  contactId: string;
  kind: ActivityKind;
  summary: string;
  detail?: string;
  actorId: string | null;
  at: string;
}

export type DuplicateMatchStrength = 'strong' | 'possible';

/** A pair/cluster of contacts flagged as the same customer (CON-S11). */
export interface DuplicateCluster {
  id: string;
  matchStrength: DuplicateMatchStrength;
  matchReason: string;
  contactIds: string[];
  suggestedPrimaryId: string;
}

export interface Campaign {
  id: string;
  name: string;
  whatsappNumberId: string;
  templateId: string;
  segmentIds: string[];
  status: 'draft' | 'scheduled' | 'sending' | 'completed' | 'failed';
  schedule: string | null;
  performance: { sent: number; delivered: number; read: number; replied: number };
}

export interface Automation {
  id: string;
  name: string;
  status: 'draft' | 'live' | 'paused';
  trigger: string;
  stepCount: number;
  ownerId: string;
  scope: { branchId?: string; whatsappNumberId?: string };
}
