import { Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components';
import { AiAgentsRoutes } from '@/modules/ai-agents/AiAgentsRoutes';
import { AutomationRoutes } from '@/modules/automation/AutomationRoutes';
import BillingPage from '@/modules/billing/BillingPage';
import CallingPage from '@/modules/calling/CallingPage';
import { CampaignsRoutes } from '@/modules/campaigns/CampaignsRoutes';
import { CatalogueOrdersRoutes } from '@/modules/catalogue-orders/CatalogueOrdersRoutes';
import { ContactsRoutes } from '@/modules/contacts/ContactsRoutes';
import { ContactSettingsRoutes } from '@/modules/contacts/settings/ContactSettingsRoutes';
import DashboardPage from '@/modules/dashboard/DashboardPage';
import InboxPage from '@/modules/inbox/InboxPage';
import InboxWindowScreen from '@/modules/inbox/InboxWindowScreen';
import InboxAnalyticsPage from '@/modules/inbox/InboxAnalyticsPage';
import LoginScreen from '@/modules/auth/LoginScreen';
import SignupScreen from '@/modules/auth/SignupScreen';
import LandingPage from '@/modules/marketing/LandingPage';
import { OnboardingRoutes } from '@/modules/onboarding/OnboardingRoutes';
import { ProviderAdminRoutes } from '@/modules/provider-admin/ProviderAdminRoutes';
import ReportsPage from '@/modules/reports/ReportsPage';
import HistoryCentre from '@/modules/settings/history/HistoryCentre';
import SettingsPage from '@/modules/settings/SettingsPage';
import { WhatsAppSettingsRoutes } from '@/modules/settings/whatsapp/WhatsAppSettingsRoutes';
import { RolesSettingsRoutes } from '@/modules/team-access/settings/RolesSettingsRoutes';
import { RoutingSettingsRoutes } from '@/modules/team-access/settings/RoutingSettingsRoutes';
import { TeamAccessRoutes } from '@/modules/team-access/TeamAccessRoutes';
import { TemplatesRoutes } from '@/modules/templates/TemplatesRoutes';
import NotFoundPage from './NotFoundPage';

/**
 * Global route table (05_ROUTE_AND_STATE_CONVENTIONS.md).
 *
 * Every module owns one top-level path. Sub-routes are added by the module's
 * own batch � nothing here should encode a screen that has not been specified.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Public, pre-auth screens — no AppShell chrome. */}
      <Route index element={<LandingPage />} />
      <Route path="login" element={<LoginScreen />} />
      <Route path="signup" element={<SignupScreen />} />

      {/* Standalone, chrome-free pop-out Inbox window (opened via "Open in new window"). */}
      <Route path="inbox-window" element={<InboxWindowScreen />} />

      {/* First-time setup and Provider Admin use dedicated shells, not AppShell. */}
      <Route path="setup/*" element={<OnboardingRoutes />} />
      <Route path="provider/*" element={<ProviderAdminRoutes />} />

      <Route element={<AppShell />}>
        <Route path="dashboard/*" element={<DashboardPage />} />
        <Route path="contacts/*" element={<ContactsRoutes />} />

        <Route path="inbox/analytics" element={<InboxAnalyticsPage />} />
        <Route path="inbox/*" element={<InboxPage />} />

        <Route path="calling/*" element={<CallingPage />} />
        <Route path="templates/*" element={<TemplatesRoutes />} />
        <Route path="campaigns/*" element={<CampaignsRoutes />} />
        <Route path="automation/*" element={<AutomationRoutes />} />

        <Route path="catalogue-orders/*" element={<CatalogueOrdersRoutes />} />

        <Route path="team-access/*" element={<TeamAccessRoutes />} />

        <Route path="ai-agents/*" element={<AiAgentsRoutes />} />
        <Route path="ai-assistance/*" element={<AiAgentsRoutes />} />

        <Route path="reports/*" element={<ReportsPage />} />

        {/* Module-owned Settings subtrees must appear before the generic Settings route. */}
        <Route path="settings/contacts/*" element={<ContactSettingsRoutes />} />
        <Route path="settings/team/*" element={<RolesSettingsRoutes />} />
        <Route path="settings/routing/*" element={<RoutingSettingsRoutes />} />
        <Route path="settings/whatsapp/*" element={<WhatsAppSettingsRoutes />} />
        <Route path="settings/history" element={<HistoryCentre />} />
        <Route path="settings/*" element={<SettingsPage />} />

        <Route path="billing/*" element={<BillingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
