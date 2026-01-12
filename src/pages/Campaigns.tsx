import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Search,
  Filter,
  Plus,
  Pencil,
  MoreHorizontal,
  MessageSquare,
  ArrowRight,
  Users,
  TrendingUp,
  Send as SendIcon,
  Clock,
} from "lucide-react";
import AIInsightsPanel from "@/components/AIInsightsPanel";

interface Campaign {
  id: string;
  name: string;
  channels: ("SMS" | "WhatsApp" | "RCS")[];
  configuration: string;
  processed: string;
  engagement: number;
  uploads: number;
  campaignTime: string;
  createdOn: string;
  status: "In-draft" | "Scheduled" | "Completed";
}

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Product launch campaign",
    channels: ["SMS", "WhatsApp", "RCS"],
    configuration: "flow_temp_234",
    processed: "800 / 1000",
    engagement: 40,
    uploads: 1,
    campaignTime: "19 Nov, 2025; 8:10 AM -19 Dec, 2025; 12:10 PM",
    createdOn: "Created on Dec 26 2024, 4:30AM",
    status: "Completed",
  },
  {
    id: "2",
    name: "Holiday promo campaign",
    channels: ["SMS", "WhatsApp", "RCS"],
    configuration: "flow_temp_234",
    processed: "800 / 1000",
    engagement: 40,
    uploads: 1,
    campaignTime: "19 Nov, 2025; 8:10 AM -19 Dec, 2025; 12:10 PM",
    createdOn: "Created on Dec 26 2024, 4:30AM",
    status: "In-draft",
  },
  {
    id: "3",
    name: "New year campaign",
    channels: ["SMS", "WhatsApp", "RCS"],
    configuration: "flow_temp_234",
    processed: "800 / 1000",
    engagement: 40,
    uploads: 1,
    campaignTime: "19 Nov, 2025; 8:10 AM -19 Dec, 2025; 12:10 PM",
    createdOn: "Created on Dec 26 2024, 4:30AM",
    status: "In-draft",
  },
  {
    id: "4",
    name: "Flash sale campaign",
    channels: ["SMS", "WhatsApp", "RCS"],
    configuration: "flow_temp_234",
    processed: "800 / 1000",
    engagement: 40,
    uploads: 1,
    campaignTime: "19 Nov, 2025; 8:10 AM -19 Dec, 2025; 12:10 PM",
    createdOn: "Created on Dec 26 2024, 4:30AM",
    status: "Scheduled",
  },
];

const ChannelBadge = ({ channel }: { channel: "SMS" | "WhatsApp" | "RCS" }) => {
  const config = {
    SMS: { bg: "bg-green-500", text: "text-white" },
    WhatsApp: { bg: "bg-green-500", text: "text-white" },
    RCS: { bg: "bg-primary", text: "text-white" },
  };

  const { bg, text } = config[channel];

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${bg} ${text}`}>
      {channel === "SMS" && <MessageSquare className="h-3 w-3" />}
      {channel === "WhatsApp" && <MessageSquare className="h-3 w-3" />}
      {channel === "RCS" && <span className="h-2 w-2 rounded-full bg-white inline-block" />}
      {channel}
    </span>
  );
};

const ChannelFlow = ({ channels }: { channels: ("SMS" | "WhatsApp" | "RCS")[] }) => {
  return (
    <div className="flex items-center gap-1.5">
      {channels.map((channel, idx) => (
        <div key={channel} className="flex items-center gap-1.5">
          <ChannelBadge channel={channel} />
          {idx < channels.length - 1 && (
            <ArrowRight className="h-3 w-3 text-muted-foreground" />
          )}
        </div>
      ))}
    </div>
  );
};

const StatusBadge = ({ status }: { status: Campaign["status"] }) => {
  const config = {
    "In-draft": "border-primary text-primary",
    Scheduled: "border-amber-500 text-amber-600",
    Completed: "border-green-500 text-green-600",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${config[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === "In-draft" ? "bg-primary" : status === "Scheduled" ? "bg-amber-500" : "bg-green-500"}`} />
      {status}
    </span>
  );
};

const CampaignCard = ({ campaign }: { campaign: Campaign }) => {
  return (
    <div className="border border-border rounded-lg bg-card p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <Checkbox className="mt-1" />
          <div>
            <h3 className="font-semibold text-foreground mb-2">{campaign.name}</h3>
            <ChannelFlow channels={campaign.channels} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={campaign.status} />
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-6 text-sm">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Configuration</p>
          <p className="text-foreground">{campaign.configuration}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Processed</p>
          <p className="text-foreground">{campaign.processed}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Engagement</p>
          <p className="text-foreground">{campaign.engagement}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Uploads</p>
          <p className="text-foreground">{campaign.uploads}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Campaign Time</p>
          <p className="text-foreground">{campaign.campaignTime}</p>
        </div>
      </div>

      <div className="mt-4 text-right">
        <span className="text-xs text-muted-foreground">{campaign.createdOn}</span>
      </div>
    </div>
  );
};

// Dashboard-style info cards
const InfoCard = ({
  icon: Icon,
  label,
  value,
  subtext,
  trend,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  subtext?: string;
  trend?: { value: number; positive: boolean };
  color: "primary" | "green" | "amber" | "blue";
}) => {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-start justify-between mb-3">
        <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span className={`text-xs font-medium flex items-center gap-1 ${trend.positive ? "text-emerald-600" : "text-red-500"}`}>
            <TrendingUp className={`h-3 w-3 ${!trend.positive && "rotate-180"}`} />
            {trend.value}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground mb-0.5">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
      {subtext && <p className="text-[10px] text-muted-foreground mt-1">{subtext}</p>}
    </div>
  );
};

const Campaigns = () => {
  const [campaignFilter, setCampaignFilter] = useState("all");

  return (
    <div className="flex-1 flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </div>
          <h1 className="text-lg font-medium text-foreground">Campaigns</h1>
        </div>
        <Button className="h-9 gap-2">
          <Plus className="h-4 w-4" />
          New Campaign
        </Button>
      </div>

      {/* Full-width Dashboard Cards */}
      <div className="px-6 pt-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <InfoCard
            icon={SendIcon}
            label="Total Campaigns"
            value={12}
            subtext="4 active this month"
            color="primary"
          />
          <InfoCard
            icon={Users}
            label="Total Reach"
            value="24.5K"
            trend={{ value: 12, positive: true }}
            subtext="Across all channels"
            color="green"
          />
          <InfoCard
            icon={TrendingUp}
            label="Avg. Engagement"
            value="38%"
            trend={{ value: 5, positive: true }}
            subtext="vs. 33% last month"
            color="blue"
          />
          <InfoCard
            icon={Clock}
            label="Scheduled"
            value={3}
            subtext="Next: Tomorrow 9AM"
            color="amber"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-h-0">
        {/* Content Area (75%) */}
        <div className="flex-1 flex flex-col min-w-0 overflow-auto px-6 pb-6">
          {/* Title and actions */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">All Campaigns</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  className="pl-9 w-[180px] h-9"
                />
              </div>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="border-b border-border mb-4">
            <Tabs value={campaignFilter} onValueChange={setCampaignFilter}>
              <TabsList className="bg-transparent p-0 h-auto gap-6">
                <TabsTrigger
                  value="all"
                  className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-3 px-0"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="scheduled"
                  className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-3 px-0"
                >
                  Scheduled
                </TabsTrigger>
                <TabsTrigger
                  value="recurring"
                  className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-3 px-0"
                >
                  Recurring
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Campaign List */}
          <div className="space-y-3">
            {mockCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </div>

        {/* AI Insights Panel (25%) */}
        <AIInsightsPanel className="w-[280px] flex-shrink-0" />
      </div>
    </div>
  );
};

export default Campaigns;
