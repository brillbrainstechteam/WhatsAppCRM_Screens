import { Outlet } from 'react-router-dom';
import { CallingDataProvider } from './calling-data-context';

/**
 * Wraps every Calling route with the module's session-scoped data provider
 * (log outcome / follow-up / assign / list actions all need to be visible
 * across the Desk, Queue, Workspace, History and Lists screens).
 */
export function CallingLayout() {
  return (
    <CallingDataProvider>
      <Outlet />
    </CallingDataProvider>
  );
}
