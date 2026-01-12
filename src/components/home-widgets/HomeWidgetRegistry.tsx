import {
  BarChart3,
  Activity,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Clock,
  Users,
  CreditCard,
  Shield,
  Calendar,
  TrendingUp,
  Bell,
  Send,
  Layers,
  Plus,
  type LucideIcon,
} from "lucide-react";

export type UserPersona = "owner" | "admin" | "child";

export type WidgetCategory =
  | "insights"
  | "operations"
  | "commerce"
  | "resources";

export type WidgetSize = "small" | "medium" | "large" | "fixed-right";

export type WidgetAccess = "full" | "filtered" | "view-only" | "hidden";

export interface HomeWidgetConfig {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: WidgetCategory;
  size: WidgetSize;
  priority: 1 | 2 | 3; // P1=Must-have, P2=Important, P3=Nice-to-have
  refreshRate: "real-time" | "hourly" | "daily" | "static";
  personaAccess: Record<UserPersona, WidgetAccess>;
  personaDefault: Record<UserPersona, boolean>;
}

export const homeWidgetRegistry: HomeWidgetConfig[] = [
  // Products Category - Broadcast & Clarity summaries
  {
    id: "broadcast-summary",
    name: "Broadcast",
    description: "Active campaigns, delivery rates, pending approvals",
    icon: Send,
    category: "insights",
    size: "medium",
    priority: 1,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "clarity-summary",
    name: "Clarity",
    description: "Customer profiles, segments, recent events",
    icon: Layers,
    category: "insights",
    size: "medium",
    priority: 1,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "quick-actions",
    name: "Quick Actions",
    description: "Common tasks and shortcuts",
    icon: Plus,
    category: "operations",
    size: "small",
    priority: 1,
    refreshRate: "static",
    personaAccess: { owner: "full", admin: "full", child: "full" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  
  // Insights Category
  {
    id: "consumption-spend",
    name: "Consumption & Spend",
    description: "Volume trends, credits, cost breakdown, channel split",
    icon: BarChart3,
    category: "insights",
    size: "large",
    priority: 2,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: false },
  },
  {
    id: "ecosystem-health",
    name: "Ecosystem Health",
    description: "SMS/WhatsApp/RCS status, latency, upcoming channels",
    icon: Activity,
    category: "insights",
    size: "small",
    priority: 1,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "full" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "performance-snapshot",
    name: "Performance Snapshot",
    description: "Delivery rates, engagement, top campaigns, failures",
    icon: TrendingUp,
    category: "insights",
    size: "medium",
    priority: 1,
    refreshRate: "hourly",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: true },
  },

  // Operations Category
  {
    id: "action-required",
    name: "Action Required",
    description: "Low credits, DND violations, pending templates, stale segments",
    icon: AlertTriangle,
    category: "operations",
    size: "fixed-right",
    priority: 1,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "scheduled-upcoming",
    name: "Scheduled & Upcoming",
    description: "Queued campaigns, recurring jobs, approval queue",
    icon: Calendar,
    category: "operations",
    size: "medium",
    priority: 2,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "recent-activity",
    name: "Recent Activity",
    description: "Last 10 campaigns, API calls, login events, changes",
    icon: Clock,
    category: "operations",
    size: "medium",
    priority: 2,
    refreshRate: "real-time",
    personaAccess: { owner: "full", admin: "full", child: "filtered" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "compliance-dnd",
    name: "Compliance & DND",
    description: "Opt-out rate, DND count, consent health, violations",
    icon: Shield,
    category: "operations",
    size: "medium",
    priority: 2,
    refreshRate: "hourly",
    personaAccess: { owner: "full", admin: "full", child: "view-only" },
    personaDefault: { owner: true, admin: true, child: false },
  },

  // Commerce Category
  {
    id: "billing-credits",
    name: "Billing & Credits",
    description: "Balance, next invoice, usage limits, payment status",
    icon: CreditCard,
    category: "commerce",
    size: "small",
    priority: 1,
    refreshRate: "daily",
    personaAccess: { owner: "full", admin: "view-only", child: "hidden" },
    personaDefault: { owner: true, admin: false, child: false },
  },
  {
    id: "recommended-for-you",
    name: "Recommended for You",
    description: "Cross-sell, upsell, feature discovery, training",
    icon: Sparkles,
    category: "commerce",
    size: "medium",
    priority: 3,
    refreshRate: "daily",
    personaAccess: { owner: "full", admin: "full", child: "hidden" },
    personaDefault: { owner: true, admin: false, child: false },
  },

  // Resources Category
  {
    id: "quick-reference",
    name: "Quick Reference",
    description: "API docs, guides, templates, support links",
    icon: BookOpen,
    category: "resources",
    size: "medium",
    priority: 2,
    refreshRate: "static",
    personaAccess: { owner: "full", admin: "full", child: "full" },
    personaDefault: { owner: true, admin: true, child: true },
  },
  {
    id: "team-access",
    name: "Team & Access",
    description: "Active users, roles, pending invites, last login",
    icon: Users,
    category: "resources",
    size: "small",
    priority: 2,
    refreshRate: "hourly",
    personaAccess: { owner: "full", admin: "full", child: "hidden" },
    personaDefault: { owner: true, admin: true, child: false },
  },
  {
    id: "announcements",
    name: "Announcements",
    description: "Platform news, releases, maintenance, tips",
    icon: Bell,
    category: "resources",
    size: "small",
    priority: 3,
    refreshRate: "daily",
    personaAccess: { owner: "full", admin: "full", child: "full" },
    personaDefault: { owner: true, admin: true, child: true },
  },
];

export const categoryLabels: Record<WidgetCategory, string> = {
  insights: "Insights & Analytics",
  operations: "Operations",
  commerce: "Commerce & Growth",
  resources: "Resources & Team",
};

export const priorityLabels: Record<1 | 2 | 3, string> = {
  1: "Essential",
  2: "Important",
  3: "Optional",
};

export const getWidgetsForPersona = (persona: UserPersona): HomeWidgetConfig[] => {
  return homeWidgetRegistry.filter(
    (w) => w.personaAccess[persona] !== "hidden"
  );
};

export const getDefaultWidgetsForPersona = (persona: UserPersona): string[] => {
  return homeWidgetRegistry
    .filter((w) => w.personaDefault[persona] && w.personaAccess[persona] !== "hidden")
    .map((w) => w.id);
};

export const getWidgetById = (id: string): HomeWidgetConfig | undefined => {
  return homeWidgetRegistry.find((w) => w.id === id);
};
