import { useSearchParams } from 'react-router-dom';
import { useWorkspace } from './workspace-context';

/**
 * Whether the workspace has a usable (non-disconnected) WhatsApp number.
 *
 * A logged-in but not-yet-connected user sees the Dashboard "zero state" and a
 * locked navigation. `?connected=0` forces the not-connected state and
 * `?connected=1` forces connected, so the first-run experience is reproducible
 * without mutating fixtures.
 */
export function useConnectionStatus(): { connected: boolean } {
  const { availableWhatsAppNumbers } = useWorkspace();
  const [searchParams] = useSearchParams();
  const forced = searchParams.get('connected');

  if (forced === '0') return { connected: false };
  if (forced === '1') return { connected: true };

  return {
    connected: availableWhatsAppNumbers.some((number) => number.connectionStatus !== 'disconnected'),
  };
}
