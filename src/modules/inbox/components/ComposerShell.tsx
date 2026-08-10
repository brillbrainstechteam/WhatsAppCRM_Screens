import { useState } from 'react';
import {
  Smile,
  Paperclip,
  LayoutTemplate,
  Zap,
  Send,
  Lock,
} from 'lucide-react';
import { Button, IconButton } from '@/design-system';
import type { ResponseWindow } from '../inbox-types';
import { ResponseWindowBanner } from './ResponseWindowBadge';
import './ComposerShell.css';

type ComposerMode = 'reply' | 'note';

interface ComposerShellProps {
  responseWindow: ResponseWindow;
  isSpam: boolean;
  isResolved: boolean;
  onSend: (text: string, mode: ComposerMode) => void;
  onChooseTemplate: () => void;
  onChooseQuickReply: () => void;
  onChooseAttachment: () => void;
}

export function ComposerShell({
  responseWindow,
  isSpam,
  isResolved,
  onSend,
  onChooseTemplate,
  onChooseQuickReply,
  onChooseAttachment,
}: ComposerShellProps) {
  const [mode, setMode] = useState<ComposerMode>('reply');
  const [text, setText] = useState('');

  const canSendFreeform = responseWindow.canSendFreeform && !isSpam && !isResolved;
  const isNoteMode = mode === 'note';

  function handleSend() {
    if (!text.trim()) return;
    onSend(text.trim(), mode);
    setText('');
  }

  // Fully disabled when spam or resolved
  if (isSpam) {
    return (
      <div className="crm-composer">
        <div className="crm-composer__disabled-msg">
          <Lock size={14} />
          Actions are restricted for spam conversations.
        </div>
      </div>
    );
  }

  if (isResolved) {
    return (
      <div className="crm-composer">
        <div className="crm-composer__disabled-msg">
          <Lock size={14} />
          This conversation is resolved.{' '}
          <button
            onClick={() => {}}
            style={{ fontWeight: 600, color: 'var(--crm-text-brand)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Reopen
          </button>
          {' '}to continue.
        </div>
      </div>
    );
  }

  // Expired window — only template sending allowed
  if (!canSendFreeform && !isNoteMode) {
    return (
      <div className="crm-composer">
        <div className="crm-composer__mode-bar">
          <button
            className="crm-composer__mode-btn crm-composer__mode-btn--active-reply"
            onClick={() => setMode('reply')}
          >
            Reply
          </button>
          <button
            className={`crm-composer__mode-btn${isNoteMode ? ' crm-composer__mode-btn--active-note' : ''}`}
            onClick={() => setMode('note')}
          >
            Internal Note
          </button>
        </div>
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <ResponseWindowBanner window={responseWindow} />
          <button className="crm-composer__choose-template-btn" onClick={onChooseTemplate}>
            <LayoutTemplate size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            Choose Template to Reply
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`crm-composer${isNoteMode ? ' crm-composer--note-mode' : ''}`}>
      <div className="crm-composer__mode-bar">
        <button
          className={`crm-composer__mode-btn${!isNoteMode ? ' crm-composer__mode-btn--active-reply' : ''}`}
          onClick={() => setMode('reply')}
        >
          Reply
        </button>
        <button
          className={`crm-composer__mode-btn${isNoteMode ? ' crm-composer__mode-btn--active-note' : ''}`}
          onClick={() => setMode('note')}
        >
          Internal Note
        </button>
      </div>

      {isNoteMode && (
        <div className="crm-composer__note-label">
          <Lock size={11} />
          Internal note — not visible to the customer. Use @mentions to notify teammates.
        </div>
      )}

      {!isNoteMode && responseWindow.status === 'expiring' && (
        <div className="crm-composer__window-banner">
          <ResponseWindowBanner window={responseWindow} />
        </div>
      )}

      <div className="crm-composer__input-area">
        <textarea
          className="crm-composer__textarea"
          placeholder={isNoteMode ? 'Add an internal note… Use @name to mention a teammate.' : 'Type a message…'}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              handleSend();
            }
          }}
          rows={3}
        />
      </div>

      <div className="crm-composer__toolbar">
        <div className="crm-composer__toolbar-left">
          {!isNoteMode && (
            <>
              <IconButton label="Emoji" icon={<Smile size={16} />} onClick={() => {}} />
              <IconButton label="Attachment" icon={<Paperclip size={16} />} onClick={onChooseAttachment} />
              <IconButton label="Template" icon={<LayoutTemplate size={16} />} onClick={onChooseTemplate} />
              <IconButton label="Quick reply" icon={<Zap size={16} />} onClick={onChooseQuickReply} />
            </>
          )}
        </div>
        <div className="crm-composer__toolbar-right">
          <Button
            variant="primary"
            size="sm"
            onClick={handleSend}
            disabled={!text.trim()}
          >
            <Send size={13} style={{ marginRight: 4 }} />
            {isNoteMode ? 'Save Note' : 'Send'}
          </Button>
        </div>
      </div>
    </div>
  );
}
