import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components';
import AiAssistancePage from '@/modules/ai-assistance/AiAssistancePage';
import AutomationPage from '@/modules/automation/AutomationPage';
import BillingPage from '@/modules/billing/BillingPage';
import CallingPage from '@/modules/calling/CallingPage';
import CampaignsPage from '@/modules/campaigns/CampaignsPage';
import CatalogueOrdersPage from '@/modules/catalogue-orders/CatalogueOrdersPage';
import { ContactsRoutes } from '@/modules/contacts/ContactsRoutes';
import { ContactSettingsRoutes } from '@/modules/contacts/settings/ContactSettingsRoutes';
import DashboardPage from '@/modules/dashboard/DashboardPage';
import InboxPage from '@/modules/inbox/InboxPage';
import InboxAnalyticsPage from '@/modules/inbox/InboxAnalyticsPage';
import { OnboardingRoutes } from '@/modules/onboarding/OnboardingRoutes';
import { ProviderAdminRoutes } from '@/modules/provider-admin/ProviderAdminRoutes';
import ReportsPage from '@/modules/reports/ReportsPage';
import HistoryCentre from '@/modules/settings/history/HistoryCentre';
import SettingsPage from '@/modules/settings/SettingsPage';
import { WhatsAppSettingsRoutes } from '@/modules/settings/whatsapp/WhatsAppSettingsRoutes';
import TeamAccessPage from '@/modules/team-access/TeamAccessPage';
import { TemplatesRoutes } from '@/modules/templates/TemplatesRoutes';
import NotFoundPage from './NotFoundPage';

/**
 * Global route table (05_ROUTE_AND_STATE_CONVENTIONS.md).
 *
 * Every module owns one top-level path. Sub-routes are added by the module's
 * own batch — nothing here should encode a screen that has not been specified.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* First-time setup and Provider Admin use their own dedicated shells (SKILL.md), not AppShell. */}
      <Route path="setup/*" element={<OnboardingRoutes />} />
      <Route path="provider/*" element={<ProviderAdminRoutes />} />
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard/*" element={<DashboardPage />} />
        <Route path="contacts/*" element={<ContactsRoutes />} />
        <Route path="inbox/analytics" element={<InboxAnalyticsPage />} />
        <Route path="inbox/*" element={<InboxPage />} />
        <Route path="calling/*" element={<CallingPage />} />
        <Route path="templates/*" element={<TemplatesRoutes />} />
        <Route path="campaigns/*" element={<CampaignsPage />} />
        <Route path="automation/*" element={<AutomationPage />} />
        <Route path="catalogue-orders/*" element={<CatalogueOrdersPage />} />
        <Route path="team-access/*" element={<TeamAccessPage />} />
        <Route path="ai-assistance/*" element={<AiAssistancePage />} />
        <Route path="reports/*" element={<ReportsPage />} />
        {/* Contacts and WhatsApp & Connections own their configuration sub-trees; the rest of Settings stays a placeholder. */}
        <Route path="settings/contacts/*" element={<ContactSettingsRoutes />} />
        <Route path="settings/whatsapp/*" element={<WhatsAppSettingsRoutes />} />
        <Route path="settings/history" element={<HistoryCentre />} />
        <Route path="settings/*" element={<SettingsPage />} />
        <Route path="billing/*" element={<BillingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
