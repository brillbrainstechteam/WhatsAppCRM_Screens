import type { ReactNode } from 'react';
import './KpiCard.css';

export interface KpiCardProps {
  label: string;
  value: ReactNode;
  /** Small delta/context line under the value. */
  meta?: string;
  icon?: ReactNode;
  /** `gold` marks the single rationed key figure on a screen. */
  emphasis?: 'default' | 'gold';
}

/** Operational KPI tile for Overview snapshots (CON-S01). */
export function KpiCard({ label, value, meta, icon, emphasis = 'default' }: KpiCardProps) {
  return (
    <div className={`crm-kpi crm-kpi--${emphasis}`}>
      <div className="crm-kpi__head">
        <span className="crm-kpi__label">{label}</span>
        {icon ? <span className="crm-kpi__icon" aria-hidden="true">{icon}</span> : null}
      </div>
      <span className="crm-kpi__value">{value}</span>
      {meta ? <span className="crm-kpi__meta">{meta}</span> : null}
    </div>
  );
}
