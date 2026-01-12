import {
  Home,
  Radio,
  Eye,
  BarChart3,
  Palette,
  Link2,
  Puzzle,
  Code2,
  Settings,
  Bell,
  LogOut,
  Megaphone,
  GitBranch,
  Tag,
  Shield,
  FileText,
  Activity,
  Users,
  Filter,
  Beaker,
  Library,
  HeartPulse,
  Fingerprint,
  LayoutDashboard,
  ScrollText,
  Download,
  MessageSquare,
  FileEdit,
  LinkIcon,
  QrCode,
  Route,
  AppWindow,
  BookOpen,
  Briefcase,
  User,
  Building2,
  CreditCard,
  DollarSign,
  type LucideIcon,
} from "lucide-react";

export interface NavNode {
  name: string;
  children: NavNode[];
  icon?: LucideIcon;
}

// Product navigation items (core platform features)
export const PRODUCT_NAV: NavNode[] = [
  { name: "Home", children: [], icon: Home },
  {
    name: "Broadcast",
    children: [
      { name: "Insights", children: [], icon: BarChart3 },
      { name: "Campaigns", children: [], icon: Megaphone },
      { name: "Flows", children: [], icon: GitBranch },
      { name: "Tags", children: [], icon: Tag },
      { name: "Watch Tower", children: [], icon: Eye },
      { name: "Governance", children: [], icon: Shield },
      {
        name: "Reports",
        children: [
          { name: "Custom Report", children: [] },
          { name: "Saved Reports", children: [] },
        ],
        icon: FileText,
      },
    ],
    icon: Radio,
  },
  {
    name: "Clarity",
    children: [
      { name: "Segments & cohorts", children: [], icon: Users },
      { name: "Funnels", children: [], icon: Filter },
      { name: "Playground", children: [], icon: Beaker },
      {
        name: "Events",
        children: [
          { name: "Live stream", children: [] },
          { name: "Library", children: [] },
          { name: "Governance", children: [] },
        ],
        icon: Library,
      },
      {
        name: "Customers",
        children: [],
        icon: Users,
      },
    ],
    icon: Eye,
  },
];

// Global navigation items (shared across products)
export const GLOBAL_NAV: NavNode[] = [
  {
    name: "Analyze",
    children: [
      { name: "Dashboards", children: [], icon: LayoutDashboard },
      { name: "Reports", children: [], icon: FileText },
    ],
    icon: BarChart3,
  },
  {
    name: "Content Studio",
    children: [
      {
        name: "Messaging",
        children: [
          {
            name: "WhatsApp",
            children: [
              { name: "Configure", children: [] },
              { name: "Templates", children: [] },
            ],
          },
          {
            name: "RCS",
            children: [
              { name: "Configure", children: [] },
              { name: "Templates", children: [] },
            ],
          },
          {
            name: "SMS",
            children: [
              { name: "Configure", children: [] },
              { name: "Templates", children: [] },
            ],
          },
        ],
        icon: MessageSquare,
      },
      { name: "Forms", children: [], icon: FileEdit },
    ],
    icon: Palette,
  },
  {
    name: "Smart links",
    children: [
      { name: "Short links", children: [], icon: LinkIcon },
      { name: "QR codes", children: [], icon: QrCode },
      { name: "Smart routing", children: [], icon: Route },
    ],
    icon: Link2,
  },
  { name: "Integrations", children: [], icon: Puzzle },
  {
    name: "Developers",
    children: [
      { name: "My Apps", children: [], icon: AppWindow },
      { name: "Documents", children: [], icon: BookOpen },
      { name: "Case Study", children: [], icon: Briefcase },
    ],
    icon: Code2,
  },
];

// User/account navigation items (footer)
export const USER_NAV: NavNode[] = [
  {
    name: "Settings",
    children: [
      { name: "User Profile", children: [], icon: User },
      { name: "Organization Settings", children: [], icon: Building2 },
      { name: "Billing and Usage", children: [], icon: CreditCard },
      { name: "Pricing", children: [], icon: DollarSign },
    ],
    icon: Settings,
  },
  { name: "Notifications", children: [], icon: Bell },
  { name: "Logout", children: [], icon: LogOut },
];

// Combined for backward compatibility
export const NAV_DATA: NavNode[] = [
  ...PRODUCT_NAV,
  ...GLOBAL_NAV,
  ...USER_NAV,
];

export const LABELS: Record<string, "Product" | "Global"> = {
  Broadcast: "Product",
  Clarity: "Product",
  Analyze: "Global",
  "Content Studio": "Global",
  "Smart links": "Global",
  Integrations: "Global",
  Developers: "Global",
};

export const slugify = (s: string): string =>
  s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

export const routeFromPath = (path: string[]): string =>
  "/" + path.map(slugify).join("/");
