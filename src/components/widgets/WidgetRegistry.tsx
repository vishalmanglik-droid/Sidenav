import {
  TrendingUp,
  FileText,
  Zap,
  BarChart3,
  Target,
  Clock,
  Users,
  Globe,
  Smartphone,
  AlertTriangle,
  Calendar,
  DollarSign,
  MessageSquare,
  Mail,
  Send,
  type LucideIcon,
} from "lucide-react";

export interface WidgetConfig {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: "performance" | "analytics" | "status" | "audience" | "time";
  size: "small" | "medium" | "large";
  defaultEnabled: boolean;
}

export const widgetRegistry: WidgetConfig[] = [
  // Performance Widgets
  {
    id: "top-campaigns",
    name: "Top Campaigns",
    description: "Your best performing campaigns by engagement",
    icon: TrendingUp,
    category: "performance",
    size: "medium",
    defaultEnabled: true,
  },
  {
    id: "top-templates",
    name: "Top Templates",
    description: "Most effective message templates",
    icon: FileText,
    category: "performance",
    size: "medium",
    defaultEnabled: true,
  },
  {
    id: "channel-performance",
    name: "Channel Performance",
    description: "Delivery and engagement across SMS, WhatsApp, RCS",
    icon: BarChart3,
    category: "performance",
    size: "large",
    defaultEnabled: true,
  },
  {
    id: "top-engagements",
    name: "Top Engagements",
    description: "Actions with highest user interaction",
    icon: Zap,
    category: "performance",
    size: "medium",
    defaultEnabled: true,
  },

  // Analytics Widgets
  {
    id: "delivery-trends",
    name: "Delivery Trends",
    description: "Message delivery rate over time",
    icon: Send,
    category: "analytics",
    size: "medium",
    defaultEnabled: false,
  },
  {
    id: "engagement-funnel",
    name: "Engagement Funnel",
    description: "From sent to conversion breakdown",
    icon: Target,
    category: "analytics",
    size: "large",
    defaultEnabled: false,
  },
  {
    id: "response-rate",
    name: "Response Rate",
    description: "User reply and interaction rates",
    icon: MessageSquare,
    category: "analytics",
    size: "small",
    defaultEnabled: false,
  },

  // Status Widgets
  {
    id: "active-campaigns",
    name: "Active Campaigns",
    description: "Currently running campaigns overview",
    icon: Calendar,
    category: "status",
    size: "small",
    defaultEnabled: false,
  },
  {
    id: "failed-deliveries",
    name: "Failed Deliveries",
    description: "Alerts for delivery failures",
    icon: AlertTriangle,
    category: "status",
    size: "small",
    defaultEnabled: false,
  },
  {
    id: "budget-utilization",
    name: "Budget Utilization",
    description: "Campaign spending vs budget",
    icon: DollarSign,
    category: "status",
    size: "medium",
    defaultEnabled: false,
  },

  // Audience Widgets
  {
    id: "audience-growth",
    name: "Audience Growth",
    description: "Subscriber growth over time",
    icon: Users,
    category: "audience",
    size: "medium",
    defaultEnabled: false,
  },
  {
    id: "geo-distribution",
    name: "Geographic Distribution",
    description: "Audience location breakdown",
    icon: Globe,
    category: "audience",
    size: "medium",
    defaultEnabled: false,
  },
  {
    id: "device-breakdown",
    name: "Device Breakdown",
    description: "Mobile vs desktop engagement",
    icon: Smartphone,
    category: "audience",
    size: "small",
    defaultEnabled: false,
  },

  // Time-based Widgets
  {
    id: "best-send-times",
    name: "Best Send Times",
    description: "Optimal hours for engagement",
    icon: Clock,
    category: "time",
    size: "medium",
    defaultEnabled: false,
  },
  {
    id: "weekly-summary",
    name: "Weekly Summary",
    description: "7-day performance overview",
    icon: BarChart3,
    category: "time",
    size: "large",
    defaultEnabled: false,
  },
];

export const categoryLabels: Record<WidgetConfig["category"], string> = {
  performance: "Performance",
  analytics: "Analytics",
  status: "Status & Alerts",
  audience: "Audience",
  time: "Time Analysis",
};

export const getDefaultEnabledWidgets = (): string[] => {
  return widgetRegistry.filter((w) => w.defaultEnabled).map((w) => w.id);
};
