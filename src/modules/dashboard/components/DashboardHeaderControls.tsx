import { Bookmark, Download, LayoutGrid, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useScopedHref } from '@/app/use-scoped-href';
import { Button, IconButton } from '@/design-system';
import { formatRelativeTime } from '../dashboard-presentation';
import './DashboardHeaderControls.css';

export interface DashboardHeaderControlsProps {
  lastUpdatedIso: string;
  nowIso: string;
  onRefresh: () => void;
  refreshing: boolean;
  canCustomise: boolean;
  canExport: boolean;
}

/** DASH-S01 §7 row 1 — Saved view, Filters, Last updated/Refresh, Export, Customise. */
export function DashboardHeaderControls({
  lastUpdatedIso,
  nowIso,
  onRefresh,
  refreshing,
  canCustomise,
  canExport,
}: DashboardHeaderControlsProps) {
  const navigate = useNavigate();
  const scopedHref = useScopedHref();

  return (
    <div className="crm-dash-header-controls">
      <Button
        variant="secondary"
        size="sm"
        iconLeft={<Bookmark />}
        onClick={() => navigate(scopedHref('/dashboard', { popover: 'saved-views' }))}
      >
        Saved views
      </Button>
      <Button
        variant="secondary"
        size="sm"
        iconLeft={<SlidersHorizontal />}
        onClick={() => navigate(scopedHref('/dashboard', { popover: 'filters' }))}
      >
        Filters
      </Button>
      <span className="crm-dash-header-controls__updated">
        {refreshing ? 'Updating…' : `Updated ${formatRelativeTime(lastUpdatedIso, nowIso)}`}
      </span>
      <IconButton
        label="Refresh dashboard"
        icon={<RefreshCw className={refreshing ? 'crm-dash-header-controls__spin' : undefined} />}
        onClick={onRefresh}
      />
      {canExport ? (
        <Button
          variant="secondary"
          size="sm"
          iconLeft={<Download />}
          onClick={() => navigate(scopedHref('/dashboard', { modal: 'export' }))}
        >
          Export
        </Button>
      ) : null}
      {canCustomise ? (
        <Button
          variant="secondary"
          size="sm"
          iconLeft={<LayoutGrid />}
          onClick={() => navigate(scopedHref('/dashboard', { mode: 'customise' }))}
        >
          Customise
        </Button>
      ) : null}
    </div>
  );
}
