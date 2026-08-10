import { Outlet } from 'react-router-dom';
import { GlobalSidebar } from './GlobalSidebar';
import { ScopeBar } from './ScopeBar';
import { TopBar } from './TopBar';
import './AppShell.css';

/**
 * Global chrome wrapping every route: sidebar + top bar + scope bar + content.
 * Target frame is 1440px desktop (CLAUDE.md §7).
 */
export function AppShell() {
  return (
    <div className="crm-app-shell">
      <GlobalSidebar />
      <div className="crm-app-shell__body">
        <TopBar />
        <ScopeBar />
        <main className="crm-app-shell__content" id="crm-main-content">
          <div className="crm-app-shell__container">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
