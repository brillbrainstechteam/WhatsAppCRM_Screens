import {
  Bot,
  MoreHorizontal,
  UserCheck,
  Tag,
  ChevronDown,
  CheckCircle,
  Activity,
  Sparkles,
} from 'lucide-react';
import { Avatar, IconButton } from '@/design-system';
import { contacts, findUser, findWhatsAppNumber } from '@/mock-data';
import type { InboxConversation } from '../inbox-types';
import { findLabel } from '../inbox-mock-data';
import { ResponseWindowBadge } from './ResponseWindowBadge';
import { SlaIndicator } from './SlaIndicator';
import type { InboxRoleCapabilities } from '../inbox-types';
import './ConversationHeader.css';

interface ConversationHeaderProps {
  conversation: InboxConversation;
  policy: InboxRoleCapabilities;
  onOpenAssign: () => void;
  onOpenStatus: () => void;
  onOpenLabels: () => void;
  onOpenActivity: () => void;
  onOpenAiTasks: () => void;
  onOpenHandoff: () => void;
  onOpenMenu: () => void;
}

export function ConversationHeader({
  conversation: c,
  policy,
  onOpenAssign,
  onOpenStatus,
  onOpenLabels,
  onOpenActivity,
  onOpenAiTasks,
  onOpenHandoff,
  onOpenMenu,
}: ConversationHeaderProps) {
  const contact = c.contactId ? contacts.find((ct) => ct.id === c.contactId) : null;
  const assignee = c.assigneeId ? findUser(c.assigneeId) : null;
  const waNumber = findWhatsAppNumber(c.whatsappNumberId);
  const displayName = contact?.name ?? c.rawMobile ?? 'Unknown';

  const statusClasses: Record<string, string> = {
    open: 'crm-conv-header__status-badge--open',
    pending: 'crm-conv-header__status-badge--pending',
    resolved: 'crm-conv-header__status-badge--resolved',
  };

  return (
    <header className="crm-conv-header">
      {c.botOwned && (
        <div className="crm-conv-header__bot-banner">
          <Bot size={13} />
          Bot-managed conversation — awaiting handoff to a human agent
          {policy.canHandoffBot && (
            <button
              onClick={onOpenHandoff}
              style={{
                marginLeft: 8,
                color: 'var(--crm-on-dark)',
                fontWeight: 600,
                background: 'rgba(255,255,255,0.15)',
                border: 'none',
                cursor: 'pointer',
                borderRadius: 4,
                padding: '2px 8px',
                fontSize: 'inherit',
              }}
            >
              Handoff
            </button>
          )}
        </div>
      )}

      <div className="crm-conv-header__top">
        <div className="crm-conv-header__identity">
          <div className="crm-conv-header__avatar-wrap">
            <Avatar name={displayName} size="md" tone={c.contactId ? 'brand' : 'muted'} />
            {c.botOwned && (
              <span className="crm-conv-header__bot-badge">
                <Bot />
              </span>
            )}
          </div>
          <div className="crm-conv-header__name-block">
            <div className="crm-conv-header__name">
              {displayName}
              {c.isSpam && (
                <span style={{ fontSize: 10, background: 'var(--crm-danger-tint)', color: 'var(--crm-danger)', padding: '1px 6px', borderRadius: 999, fontWeight: 600 }}>
                  SPAM
                </span>
              )}
            </div>
            {waNumber && (
              <div className="crm-conv-header__number-name">
                via {waNumber.displayName}
              </div>
            )}
          </div>
        </div>

        <div className="crm-conv-header__actions">
          {c.aiTaskCount > 0 && (
            <IconButton
              label="AI suggestions"
              icon={<Sparkles size={16} />}
              onClick={onOpenAiTasks}
              badge={String(c.aiTaskCount)}
            />
          )}
          <IconButton label="Activity" icon={<Activity size={16} />} onClick={onOpenActivity} />
          <IconButton label="More options" icon={<MoreHorizontal size={16} />} onClick={onOpenMenu} />
        </div>
      </div>

      <div className="crm-conv-header__meta">
        {/* Status */}
        <div className="crm-conv-header__meta-item">
          <button
            className={`crm-conv-header__status-badge ${statusClasses[c.status]}`}
            onClick={onOpenStatus}
          >
            {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
            <ChevronDown size={10} style={{ marginLeft: 2 }} />
          </button>
        </div>

        {/* Assignee */}
        <div className="crm-conv-header__meta-item">
          <button onClick={policy.canReassign ? onOpenAssign : undefined} style={{ cursor: policy.canReassign ? 'pointer' : 'default' }}>
            <UserCheck size={11} />
            {assignee ? assignee.name : 'Unassigned'}
            {policy.canReassign && <ChevronDown size={10} />}
          </button>
        </div>

        {/* Response window */}
        <div className="crm-conv-header__meta-item">
          <ResponseWindowBadge window={c.responseWindow} />
        </div>

        {/* SLA */}
        <div className="crm-conv-header__meta-item">
          <SlaIndicator sla={c.sla} compact />
        </div>

        {/* Labels */}
        <div className="crm-conv-header__meta-item">
          <div className="crm-conv-header__labels">
            {c.labelIds.map((lid) => {
              const label = findLabel(lid);
              if (!label) return null;
              return (
                <span
                  key={lid}
                  className="crm-conv-header__label-pill"
                  style={{
                    background: `${label.color}18`,
                    color: label.color,
                    borderColor: `${label.color}40`,
                  }}
                >
                  {label.name}
                </span>
              );
            })}
            <button onClick={onOpenLabels} style={{ display: 'flex', alignItems: 'center', gap: 3, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--crm-text-muted)', padding: '1px 4px', borderRadius: 4 }}>
              <Tag size={11} />
              {c.labelIds.length === 0 ? 'Add label' : ''}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
