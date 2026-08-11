import {
  Bot,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Megaphone,
  PhoneCall,
  ChartNoAxesCombined,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  UsersRound,
  FileText,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ModuleKey } from '@/mock-data';

export interface NavItem {
  key: ModuleKey;
  label: string;
  path: string;
  icon: LucideIcon;
  /** Which navigation group the item sits in. */
  group: 'operate' | 'grow' | 'administer';
  /** False until the module's own batch has been implemented. */
  implemented: boolean;
  /** Shown on the placeholder screen so reviewers know what the module owns. */
  ownership: string;
}

/**
 * Single source of truth for the left navigation and the placeholder routes in
 * 05_ROUTE_AND_STATE_CONVENTIONS.md. Adding a module means adding one entry.
 */
export const navItems: NavItem[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    group: 'operate',
    implemented: true,
    ownership:
      'Operational control centre: business health, work requiring attention and cross-module summaries with drill-down to exact records.',
  },
  {
    key: 'contacts',
    label: 'Contacts',
    path: '/contacts',
    icon: Users,
    group: 'operate',
    implemented: false,
    ownership:
      'Canonical customer identity, classification, consent, source, segmentation, ownership, data quality and Customer 360.',
  },
  {
    key: 'inbox',
    label: 'Inbox',
    path: '/inbox',
    icon: MessageSquare,
    group: 'operate',
    implemented: false,
    ownership:
      'Shared conversation workspace: ownership, reply workflow, labels, notes, handoff, customer context and response-window guidance.',
  },
  {
    key: 'calling',
    label: 'Calling',
    path: '/calling',
    icon: PhoneCall,
    group: 'operate',
    implemented: false,
    ownership:
      'Call queues, call preparation, outcomes, follow-ups, call history and telephony integration.',
  },
  {
    key: 'templates',
    label: 'Templates',
    path: '/templates',
    icon: FileText,
    group: 'grow',
    implemented: true,
    ownership:
      'WhatsApp template repository, guided creation, validation, Meta approval/sync and template governance.',
  },
  {
    key: 'campaigns',
    label: 'Campaigns',
    path: '/campaigns',
    icon: Megaphone,
    group: 'grow',
    implemented: false,
    ownership:
      'Audience selection, personalization, scheduling, send progress, recipient results and follow-up/retargeting.',
  },
  {
    key: 'automation',
    label: 'Journeys & Automation',
    path: '/automation',
    icon: Bot,
    group: 'grow',
    implemented: false,
    ownership:
      'Trigger-driven workflows, conditions, delays, data collection, actions, human handoff, testing and monitoring.',
  },
  {
    key: 'catalogue-orders',
    label: 'Catalogue & Orders',
    path: '/catalogue-orders',
    icon: ShoppingBag,
    group: 'grow',
    implemented: false,
    ownership:
      'Product catalogue, product sharing, cart/checkout, payment, order status, returns and commerce analytics.',
  },
  {
    key: 'ai-assistance',
    label: 'AI Agents',
    path: '/ai-agents',
    icon: Sparkles,
    group: 'grow',
    implemented: true,
    ownership:
      'Configure AI agent role, knowledge, permissions and safety boundaries; test before activation; audit and control usage/cost.',
  },
  {
    key: 'team-access',
    label: 'Team & Access',
    path: '/team-access',
    icon: UsersRound,
    group: 'administer',
    implemented: false,
    ownership:
      'Users, teams, roles, permissions, WhatsApp-number access, workload/availability, assignment, handover and audit.',
  },
  {
    key: 'reports',
    label: 'Reports',
    path: '/reports',
    icon: ChartNoAxesCombined,
    group: 'administer',
    implemented: false,
    ownership:
      'Advanced historical, cross-module, scheduled and exportable analytics beyond module-local reporting.',
  },
  {
    key: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    group: 'administer',
    implemented: false,
    ownership:
      'Workspace configuration, connected numbers, integrations, shared masters, permissions and defaults.',
  },
  {
    key: 'billing',
    label: 'Billing',
    path: '/billing',
    icon: CreditCard,
    group: 'administer',
    implemented: false,
    ownership: 'Plan, usage, conversation charges, invoices and payment methods.',
  },
];

export const navGroups: { key: NavItem['group']; label: string }[] = [
  { key: 'operate', label: 'Operate' },
  { key: 'grow', label: 'Grow' },
  { key: 'administer', label: 'Administer' },
];

export function findNavItem(key: ModuleKey): NavItem | undefined {
  return navItems.find((item) => item.key === key);
}
