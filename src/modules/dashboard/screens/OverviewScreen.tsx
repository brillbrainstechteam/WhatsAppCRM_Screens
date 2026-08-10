import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components';
import { useScreenState } from '@/app/use-screen-state';
import { useAlertStatus } from '../alert-status-context';
import { ALL_SCOPE, useWorkspace } from '@/app/workspace-context';
import { Banner, Button, LoadingSkeleton } from '@/design-system';
import {
  DASHBOARD_REFERENCE_NOW,
  aiInsights,
  businessSnapshot,
  commerceSnapshot,
  inboxSnapshot,
  setupCompletionPercent,
  setupSteps,
  setupStepsAllComplete,
  trendSeries,
  usageWarnings,
  type WhatsAppNumber,
} from '@/mock-data';
import {
  AgentSnapshotWidget,
  AiSummaryWidget,
  ActivityContinueWorkSection,
  AttentionSection,
  AutomationHealthWidget,
  BusinessSnapshotSection,
  CampaignSummaryWidget,
  CustomiseDashboardPanel,
  DashboardHeaderControls,
  InboxSnapshotWidget,
  OrdersPaymentsWidget,
  SalesCallingWidget,
  SetupChecklistWidget,
  TeamWorkloadWidget,
  TrendsSection,
  UsageWarningBanner,
  WelcomeBar,
  WhatsAppHealthWidget,
} from '../components';
import { useDashboardWidgetPrefs, type WidgetVisibility } from '../dashboard-preferences';
import {
  contactsOwnedBy,
  highValueCustomers,
  personalWorkload,
  pipelineByStage,
  scopedActivity,
  scopedAlerts,
  scopedAutomations,
  scopedCampaigns,
  scopedContinueWork,
  scopedTeamWorkload,
  stalledQualifiedLeads,
  type DashboardScope,
} from '../dashboard-selectors';
import { widgetPolicyFor } from '../role-widget-policy';
import '../Dashboard.css';

/**
 * DASH-S01 — Dashboard Overview. Priority first (Attention), business summary
 * second, operational-domain widgets third, trends/insights fourth, secondary
 * information last (DASHBOARD_GENERATION_SPEC.md §7). `?state=` reproduces
 * loading / setup-incomplete (default) / healthy / partial-error without a
 * separate page per state.
 */
export default function OverviewScreen() {
  const { role, branchId, whatsappNumberId, branch, whatsappNumber, currentUser, availableWhatsAppNumbers } =
    useWorkspace();
  const { state } = useScreenState();
  const { overrides } = useAlertStatus();
  const [searchParams, setSearchParams] = useSearchParams();
  const [refreshing, setRefreshing] = useState(false);
  const { visibility, save, reset } = useDashboardWidgetPrefs(role);

  const policy = widgetPolicyFor(role);
  const isCustomising = searchParams.get('mode') === 'customise' && policy.customise;

  const exitCustomise = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('mode');
      return next;
    });
  const scope: DashboardScope = {
    branchId: branchId === ALL_SCOPE ? null : branchId,
    whatsappNumberId: whatsappNumberId === ALL_SCOPE ? null : whatsappNumberId,
  };

  const isHealthy = state === 'healthy';
  const isPartialError = state === 'partial-error';
  const isLoading = state === 'loading';

  const steps = isHealthy ? setupStepsAllComplete() : setupSteps;
  const setupPercent = setupCompletionPercent(steps);
  const alerts = isHealthy ? [] : scopedAlerts(scope, overrides);

  const scopeNote = [
    branch ? branch.name : 'All branches',
    whatsappNumber ? whatsappNumber.displayName : 'All numbers',
  ].join(' · ');

  function handleRefresh() {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 900);
  }

  if (isLoading) {
    return (
      <div className="crm-dashboard-overview">
        <PageHeader title="Dashboard" description={`Loading for ${scopeNote}…`} />
        <LoadingSkeleton height={90} />
        <LoadingSkeleton height={160} />
        <LoadingSkeleton height={220} />
        <LoadingSkeleton height={160} />
      </div>
    );
  }

  return (
    <div className="crm-dashboard-overview">
      <PageHeader
        title="Dashboard"
        description={`Operational control centre for ${scopeNote}.`}
        actions={
          <DashboardHeaderControls
            lastUpdatedIso={DASHBOARD_REFERENCE_NOW}
            nowIso={DASHBOARD_REFERENCE_NOW}
            onRefresh={handleRefresh}
            refreshing={refreshing}
            canCustomise={policy.customise}
            canExport={policy.export}
          />
        }
      />

      {isPartialError ? (
        <Banner
          tone="danger"
          title="Some Dashboard data could not be loaded"
          description="Campaign and trend figures failed to refresh. The rest of the Dashboard is showing current data."
          actions={
            <Button variant="secondary" size="sm" onClick={handleRefresh}>
              Retry
            </Button>
          }
        />
      ) : null}

      <WelcomeBar firstName={currentUser.name.split(' ')[0]} />

      {isCustomising ? (
        <CustomiseDashboardPanel
          visibility={visibility}
          allowedKeys={allowedCustomiseKeys(policy, setupPercent)}
          onSave={(next) => {
            save(next);
            exitCustomise();
          }}
          onCancel={exitCustomise}
          onReset={reset}
        />
      ) : null}

      <section aria-label="Needs attention" className="crm-dash-section">
        <h2 className="crm-dash-section-title">Needs attention</h2>
        <AttentionSection alerts={role === 'agent' ? alerts.filter((a) => a.category === 'inbox') : alerts} />
      </section>

      {role === 'agent' ? (
        <AgentOverview scope={scope} userId={currentUser.id} />
      ) : (
        <OwnerManagerOverview
          scope={scope}
          policy={policy}
          steps={steps}
          setupPercent={setupPercent}
          isPartialError={isPartialError}
          isHealthy={isHealthy}
          visibility={visibility}
          numbers={whatsappNumber ? [whatsappNumber] : availableWhatsAppNumbers}
        />
      )}
    </div>
  );
}

function allowedCustomiseKeys(
  policy: ReturnType<typeof widgetPolicyFor>,
  setupPercent: number,
): Set<string> {
  const keys = new Set<string>();
  if (policy.setupChecklist && setupPercent < 100) keys.add('setup');
  if (policy.businessSnapshot !== 'hidden') keys.add('businessSnapshot');
  if (policy.whatsappHealth) keys.add('whatsappHealth');
  keys.add('salesCalling');
  if (policy.ordersPayments !== 'hidden' || policy.team) keys.add('ordersTeam');
  if (policy.automation) keys.add('automation');
  if (policy.trends) keys.add('trends');
  if (policy.aiSummary) keys.add('aiSummary');
  keys.add('activity');
  return keys;
}

function AgentOverview({ scope, userId }: { scope: DashboardScope; userId: string }) {
  const own = personalWorkload(userId);
  const assignedLeads = contactsOwnedBy(userId, scope).length;

  return (
    <>
      <AgentSnapshotWidget
        pendingReplies={own?.openCount ?? 0}
        overdueFollowups={own?.overdueCount ?? 0}
        assignedLeads={assignedLeads}
      />
      <ActivityContinueWorkSection activity={scopedActivity(userId)} continueWork={scopedContinueWork(userId)} />
    </>
  );
}

function OwnerManagerOverview({
  scope,
  policy,
  steps,
  setupPercent,
  isPartialError,
  isHealthy,
  visibility,
  numbers,
}: {
  scope: DashboardScope;
  policy: ReturnType<typeof widgetPolicyFor>;
  steps: ReturnType<typeof setupStepsAllComplete>;
  setupPercent: number;
  isPartialError: boolean;
  isHealthy: boolean;
  visibility: WidgetVisibility;
  numbers: WhatsAppNumber[];
}) {
  const pipeline = pipelineByStage(scope);
  const stalledCount = stalledQualifiedLeads(scope).length;
  const highValueCount = highValueCustomers(scope).length;
  const campaigns = scopedCampaigns(scope);
  const teamRows = scopedTeamWorkload(scope);
  const automations = scopedAutomations(scope);

  return (
    <>
      {policy.setupChecklist && setupPercent < 100 && visibility.setup ? (
        <SetupChecklistWidget steps={steps} percent={setupPercent} />
      ) : null}

      {policy.businessSnapshot !== 'hidden' && visibility.businessSnapshot ? (
        <BusinessSnapshotSection snapshot={businessSnapshot} level={policy.businessSnapshot} periodLabel="Last 7 days" />
      ) : null}

      {policy.whatsappHealth && visibility.whatsappHealth ? (
        <div className="crm-dash-two-col">
          <WhatsAppHealthWidget numbers={numbers} forceHealthy={isHealthy} forcePartial={isPartialError} />
          <InboxSnapshotWidget snapshot={inboxSnapshot} />
        </div>
      ) : null}

      {visibility.salesCalling ? (
        <div className="crm-dash-two-col">
          <SalesCallingWidget pipeline={pipeline} stalledCount={stalledCount} highValueCount={highValueCount} />
          {policy.campaigns ? (
            <CampaignSummaryWidget campaigns={campaigns} forceState={isPartialError ? 'error' : undefined} />
          ) : null}
        </div>
      ) : null}

      {(policy.ordersPayments !== 'hidden' || policy.team) && visibility.ordersTeam ? (
        <div className="crm-dash-two-col">
          {policy.ordersPayments !== 'hidden' ? (
            <OrdersPaymentsWidget snapshot={commerceSnapshot} level={policy.ordersPayments} />
          ) : null}
          {policy.team ? <TeamWorkloadWidget rows={teamRows} canReassign={policy.reassignWork} /> : null}
        </div>
      ) : null}

      {policy.automation && visibility.automation ? (
        <AutomationHealthWidget rows={automations} forceState={isPartialError ? 'disconnected' : undefined} />
      ) : null}

      {policy.trends && visibility.trends ? (
        <TrendsSection series={trendSeries} forceState={isPartialError ? 'error' : undefined} />
      ) : null}

      {policy.aiSummary && visibility.aiSummary ? <AiSummaryWidget insights={aiInsights} /> : null}

      {visibility.activity ? (
        <ActivityContinueWorkSection activity={scopedActivity()} continueWork={scopedContinueWork()} />
      ) : null}

      {policy.usageWarning ? <UsageWarningBanner warnings={usageWarnings} /> : null}
    </>
  );
}
