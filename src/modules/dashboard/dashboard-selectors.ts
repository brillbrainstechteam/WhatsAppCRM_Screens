import {
  activityFeed,
  automationHealth,
  contacts,
  continueWorkItems,
  dashboardAlerts,
  dashboardAutomations,
  dashboardCampaigns,
  findUser,
  findWhatsAppNumber,
  teamWorkload,
  type ActivityFeedItem,
  type Automation,
  type AutomationHealthRow,
  type Campaign,
  type Contact,
  type ContinueWorkItem,
  type DashboardAlert,
  type TeamWorkloadRow,
} from '@/mock-data';

/**
 * Pure, deterministic read models over the Dashboard fixtures, scoped by
 * branch/WhatsApp number the same way `contact-selectors.ts` scopes Contacts.
 * Screens and widgets call these instead of filtering inline so every surface
 * (Overview, Alerts, drawers) stays consistent.
 */
export interface DashboardScope {
  branchId?: string | null;
  whatsappNumberId?: string | null;
}

function inBranchScope(entityBranchId: string | undefined, scope: DashboardScope): boolean {
  if (!scope.branchId || !entityBranchId) return true;
  return entityBranchId === scope.branchId;
}

function inNumberScope(entityNumberId: string | undefined, scope: DashboardScope): boolean {
  if (!scope.whatsappNumberId || !entityNumberId) return true;
  return entityNumberId === scope.whatsappNumberId;
}

/* ------------------------------------------------------------------------- */
/* Alerts (DASH-S01 Attention section, DASH-S02, DASH-S03)                    */
/* ------------------------------------------------------------------------- */

/** Session-local acknowledge/dismiss/resolve overrides, keyed by alert id. */
export type AlertStatusOverrides = Record<string, DashboardAlert['status']>;

function effectiveStatus(alert: DashboardAlert, overrides: AlertStatusOverrides): DashboardAlert['status'] {
  return overrides[alert.id] ?? alert.status;
}

export function scopedAlerts(
  scope: DashboardScope,
  overrides: AlertStatusOverrides = {},
  includeClosed = false,
): DashboardAlert[] {
  return dashboardAlerts.filter(
    (alert) =>
      inBranchScope(alert.branchId, scope) &&
      inNumberScope(alert.whatsappNumberId, scope) &&
      (includeClosed || effectiveStatus(alert, overrides) === 'open'),
  );
}

export function findDashboardAlert(id: string): DashboardAlert | undefined {
  return dashboardAlerts.find((alert) => alert.id === id);
}

export interface AlertFilters {
  severity?: string | null;
  category?: string | null;
  status?: string | null;
}

export function filterAlerts(
  scope: DashboardScope,
  filters: AlertFilters,
  overrides: AlertStatusOverrides = {},
): DashboardAlert[] {
  return dashboardAlerts.filter((alert) => {
    if (!inBranchScope(alert.branchId, scope)) return false;
    if (!inNumberScope(alert.whatsappNumberId, scope)) return false;
    const status = effectiveStatus(alert, overrides);
    if (filters.severity && alert.severity !== filters.severity) return false;
    if (filters.category && alert.category !== filters.category) return false;
    if (filters.status && status !== filters.status) return false;
    if (!filters.status && status === 'dismissed') return false;
    return true;
  });
}

/* ------------------------------------------------------------------------- */
/* WhatsApp health (DASH-S05/S06)                                             */
/*                                                                             */
/* Deliberately no branch/number-only "scopedWhatsAppNumbers" selector here — */
/* number visibility depends on the acting user's `permittedWhatsAppNumberIds`*/
/* and the number's `permittedRoles`, not just branch/number scope. Screens   */
/* must read `availableWhatsAppNumbers` from `useWorkspace()` instead, which  */
/* already applies that permission check.                                    */
/* ------------------------------------------------------------------------- */

export function numberAlerts(numberId: string, overrides: AlertStatusOverrides = {}): DashboardAlert[] {
  return dashboardAlerts.filter(
    (alert) => alert.whatsappNumberId === numberId && effectiveStatus(alert, overrides) === 'open',
  );
}

/* ------------------------------------------------------------------------- */
/* Contacts-derived pipeline figures — Dashboard reads shared Contact fixtures */
/* directly; it does not depend on the Contacts module's own selectors.       */
/* ------------------------------------------------------------------------- */

const STALLED_QUALIFIED_DAYS = 7;
const REFERENCE_NOW = new Date('2026-08-10T09:20:00+05:30').getTime();

function scopedContacts(scope: DashboardScope): Contact[] {
  return contacts.filter(
    (contact) =>
      inBranchScope(contact.branchId, scope) && inNumberScope(contact.primaryWhatsAppNumberId, scope),
  );
}

export function stalledQualifiedLeads(scope: DashboardScope): Contact[] {
  return scopedContacts(scope).filter((contact) => {
    if (contact.stage !== 'qualified') return false;
    const idleDays = (REFERENCE_NOW - new Date(contact.lastActivityAt).getTime()) / (24 * 60 * 60 * 1000);
    return idleDays >= STALLED_QUALIFIED_DAYS;
  });
}

export function highValueCustomers(scope: DashboardScope): Contact[] {
  return scopedContacts(scope).filter(
    (contact) => contact.salesTier === 'platinum' || contact.salesTier === 'gold',
  );
}

export interface PipelineSlice {
  label: string;
  value: number;
  stage: string;
}

export function contactsOwnedBy(userId: string, scope: DashboardScope): Contact[] {
  return scopedContacts(scope).filter((contact) => contact.ownerId === userId);
}

export function pipelineByStage(scope: DashboardScope): PipelineSlice[] {
  const stages: Contact['stage'][] = ['new', 'engaged', 'qualified', 'customer', 'dormant'];
  const scoped = scopedContacts(scope);
  return stages.map((stage) => ({
    label: stage.charAt(0).toUpperCase() + stage.slice(1),
    stage,
    value: scoped.filter((contact) => contact.stage === stage).length,
  }));
}

/* ------------------------------------------------------------------------- */
/* Team workload (DASH-S01 §7 row 8, DASH-S15)                                */
/* ------------------------------------------------------------------------- */

export function scopedTeamWorkload(scope: DashboardScope): TeamWorkloadRow[] {
  return teamWorkload.filter((row) => {
    const user = findUser(row.userId);
    return user ? inBranchScope(user.branchId, scope) : true;
  });
}

export function overloadedUsers(scope: DashboardScope): TeamWorkloadRow[] {
  return scopedTeamWorkload(scope).filter((row) => row.status === 'overloaded');
}

export function inactiveUsersWithPendingWork(scope: DashboardScope): TeamWorkloadRow[] {
  return scopedTeamWorkload(scope).filter((row) => row.status === 'inactive' && row.openCount > 0);
}

export function personalWorkload(userId: string): TeamWorkloadRow | undefined {
  return teamWorkload.find((row) => row.userId === userId);
}

/* ------------------------------------------------------------------------- */
/* Campaigns (DASH-S01 §7 row 7)                                              */
/* ------------------------------------------------------------------------- */

export function scopedCampaigns(scope: DashboardScope): Campaign[] {
  return dashboardCampaigns.filter((campaign) => {
    const number = findWhatsAppNumber(campaign.whatsappNumberId);
    return (
      inNumberScope(campaign.whatsappNumberId, scope) && inBranchScope(number?.branchId, scope)
    );
  });
}

/* ------------------------------------------------------------------------- */
/* Automation health (DASH-S01 §7 row 9)                                      */
/* ------------------------------------------------------------------------- */

export function scopedAutomations(scope: DashboardScope): { automation: Automation; health: AutomationHealthRow }[] {
  return dashboardAutomations
    .filter((automation) => inBranchScope(automation.scope.branchId, scope))
    .map((automation) => ({
      automation,
      health: automationHealth.find((row) => row.automationId === automation.id) ?? {
        automationId: automation.id,
        stuckCount: 0,
        stuckSinceHours: 0,
        integrationOk: true,
      },
    }));
}

/* ------------------------------------------------------------------------- */
/* Activity + Continue Work (DASH-S11, DASH-S01 §7 row 12)                    */
/* ------------------------------------------------------------------------- */

export function scopedActivity(ownerId?: string): ActivityFeedItem[] {
  const feed = ownerId ? activityFeed.filter((item) => item.actorId === ownerId) : activityFeed;
  return [...feed].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
}

export function scopedContinueWork(ownerId?: string): ContinueWorkItem[] {
  const items = ownerId ? continueWorkItems.filter((item) => item.ownerId === ownerId) : continueWorkItems;
  return [...items].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}
