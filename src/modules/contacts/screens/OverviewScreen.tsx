import {
  CopyPlus,
  FileWarning,
  Plus,
  Radio,
  Upload,
  UserRoundX,
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components';
import { useScopedHref } from '@/app/use-scoped-href';
import { useWorkspace } from '@/app/workspace-context';
import { AttentionCard, Button, EmptyState, KpiCard } from '@/design-system';
import { BreakdownBars, contentStateView } from '../components';
import { mixByOwner, mixBySource, mixByStage, overviewStats } from '../contact-selectors';
import './OverviewScreen.css';

/**
 * CON-S01 — Contacts Overview. Action-oriented operational snapshot: KPIs,
 * attention cards that drill into filtered lists, customer mix and quick
 * actions. It does not reproduce enterprise Reports (that is CON-S10).
 */
export default function OverviewScreen() {
  const navigate = useNavigate();
  const scopedHref = useScopedHref();
  const [searchParams, setSearchParams] = useSearchParams();
  const { branchId, whatsappNumberId, branch, whatsappNumber } = useWorkspace();

  const scope = {
    branchId: branchId === 'all' ? null : branchId,
    whatsappNumberId: whatsappNumberId === 'all' ? null : whatsappNumberId,
  };
  const stats = overviewStats(scope);

  const state = searchParams.get('state');
  const clearState = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('state');
      return next;
    });
  const stateView = contentStateView(state, { onRetry: clearState });

  const scopeNote = [
    branch ? branch.name : 'All branches',
    whatsappNumber ? whatsappNumber.displayName : 'All numbers',
  ].join(' · ');

  return (
    <div className="crm-overview">
      <PageHeader
        title="Contacts Overview"
        description={`Operational snapshot for ${scopeNote}. Drill into any figure for the exact contacts behind it.`}
        actions={
          <>
            <Button
              variant="secondary"
              iconLeft={<Upload />}
              onClick={() => navigate(scopedHref('/contacts/imports/new/method'))}
            >
              Import
            </Button>
            <Button
              variant="primary"
              iconLeft={<Plus />}
              onClick={() => navigate(scopedHref('/contacts/all', { drawer: 'contact', mode: 'add' }))}
            >
              Add contact
            </Button>
          </>
        }
      />

      {stateView ??
        (state === 'empty' ? (
          <EmptyState
            title="No contacts in this workspace yet"
            description="Add your first contact or import a list to see your operational snapshot here."
            actions={
              <Button variant="primary" iconLeft={<Plus />} onClick={() => navigate(scopedHref('/contacts/all', { drawer: 'contact', mode: 'add' }))}>
                Add contact
              </Button>
            }
          />
        ) : (
          <OverviewBody />
        ))}
    </div>
  );

  function OverviewBody() {
    return (
      <>
      <section aria-label="Key figures" className="crm-overview__kpis">
        <KpiCard label="Total contacts" value={stats.total} meta="In current scope" />
        <KpiCard label="Active" value={stats.active} meta="Opted-in and engaged" />
        <KpiCard label="Unsubscribed" value={stats.unsubscribed} meta="Opted out of messaging" />
        <KpiCard
          label="Newly added"
          value={stats.newlyAdded}
          meta="Last 14 days"
          emphasis="gold"
        />
      </section>

      <section aria-label="Needs attention" className="crm-overview__section">
        <h2 className="crm-overview__section-title">Needs attention</h2>
        <div className="crm-overview__attention">
          <AttentionCard
            title="Incomplete profiles"
            count={stats.incomplete}
            description="Missing company, email or consent"
            icon={<FileWarning />}
            tone="warn"
            to={scopedHref('/contacts/data-quality')}
          />
          <AttentionCard
            title="Possible duplicates"
            count={stats.duplicateContacts}
            description="Contacts flagged as the same person"
            icon={<CopyPlus />}
            tone="warn"
            to={scopedHref('/contacts/data-quality')}
          />
          <AttentionCard
            title="Consent pending"
            count={stats.consentPending}
            description="No opt-in recorded yet"
            icon={<Radio />}
            tone="danger"
            to={scopedHref('/contacts/all', { consent: 'pending' })}
          />
          <AttentionCard
            title="Unsubscribed"
            count={stats.unsubscribed}
            description="Excluded from campaigns"
            icon={<UserRoundX />}
            tone="neutral"
            to={scopedHref('/contacts/all', { consent: 'opted-out' })}
          />
        </div>
      </section>

      <section aria-label="Customer mix" className="crm-overview__section">
        <h2 className="crm-overview__section-title">Customer mix</h2>
        <div className="crm-overview__mix">
          <BreakdownBars title="By stage" items={mixByStage(scope)} total={stats.total} />
          <BreakdownBars title="By source" items={mixBySource(scope)} total={stats.total} />
          <BreakdownBars title="By owner" items={mixByOwner(scope)} total={stats.total} />
        </div>
      </section>
      </>
    );
  }
}
