import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Mail,
  Smartphone,
  ArrowUpRight,
  Clock,
  Users,
  Globe,
  AlertTriangle,
  DollarSign,
  Target,
  Send,
} from "lucide-react";

// Widget wrapper for consistent styling
const WidgetCard = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <Card className={`h-full ${className}`}>
    <CardHeader className="pb-2">
      <CardTitle className="text-sm font-semibold">{title}</CardTitle>
    </CardHeader>
    <CardContent className="pt-0">{children}</CardContent>
  </Card>
);

// Top Campaigns Widget
export const TopCampaignsWidget = () => {
  const campaigns = [
    { name: "Summer Sale Blast", engagement: 34.2, trend: "up" },
    { name: "New Product Launch", engagement: 28.5, trend: "up" },
    { name: "Customer Win-back", engagement: 22.1, trend: "down" },
  ];

  return (
    <WidgetCard title="Top Performing Campaigns">
      <div className="space-y-3">
        {campaigns.map((campaign, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-2 rounded-md bg-muted/50"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground w-4">
                #{idx + 1}
              </span>
              <span className="text-sm font-medium truncate max-w-[140px]">
                {campaign.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold">
                {campaign.engagement}%
              </span>
              {campaign.trend === "up" ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-rose-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Top Templates Widget
export const TopTemplatesWidget = () => {
  const templates = [
    { name: "Flash Sale Alert", uses: 1240, ctr: 12.4 },
    { name: "Welcome Series #1", uses: 890, ctr: 18.2 },
    { name: "Abandoned Cart", uses: 756, ctr: 24.8 },
  ];

  return (
    <WidgetCard title="Top Performing Templates">
      <div className="space-y-3">
        {templates.map((template, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium truncate max-w-[160px]">
                {template.name}
              </span>
              <Badge variant="secondary" className="text-[10px]">
                {template.ctr}% CTR
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Progress value={template.ctr * 3} className="h-1.5 flex-1" />
              <span className="text-[10px] text-muted-foreground">
                {template.uses} uses
              </span>
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Channel Performance Widget
export const ChannelPerformanceWidget = () => {
  const channels = [
    {
      name: "SMS",
      icon: MessageSquare,
      delivered: 98.2,
      opened: 45.3,
      clicked: 12.1,
      color: "text-blue-500",
      bg: "bg-blue-500",
    },
    {
      name: "WhatsApp",
      icon: Smartphone,
      delivered: 99.1,
      opened: 72.4,
      clicked: 28.3,
      color: "text-emerald-500",
      bg: "bg-emerald-500",
    },
    {
      name: "RCS",
      icon: Mail,
      delivered: 94.5,
      opened: 68.2,
      clicked: 22.7,
      color: "text-purple-500",
      bg: "bg-purple-500",
    },
  ];

  return (
    <WidgetCard title="Channel Performance">
      <div className="space-y-4">
        {channels.map((channel) => (
          <div key={channel.name} className="space-y-2">
            <div className="flex items-center gap-2">
              <channel.icon className={`h-4 w-4 ${channel.color}`} />
              <span className="text-sm font-medium">{channel.name}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded bg-muted/50">
                <p className="text-xs text-muted-foreground">Delivered</p>
                <p className="text-sm font-semibold">{channel.delivered}%</p>
              </div>
              <div className="p-2 rounded bg-muted/50">
                <p className="text-xs text-muted-foreground">Opened</p>
                <p className="text-sm font-semibold">{channel.opened}%</p>
              </div>
              <div className="p-2 rounded bg-muted/50">
                <p className="text-xs text-muted-foreground">Clicked</p>
                <p className="text-sm font-semibold">{channel.clicked}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Top Engagements Widget
export const TopEngagementsWidget = () => {
  const actions = [
    { action: "Link Clicks", count: 24500, change: 12 },
    { action: "Replies", count: 8920, change: -3 },
    { action: "Button Taps", count: 15340, change: 8 },
  ];

  return (
    <WidgetCard title="Top Engagement Actions">
      <div className="space-y-3">
        {actions.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-2 rounded-md bg-muted/50"
          >
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{item.action}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">
                {(item.count / 1000).toFixed(1)}K
              </span>
              <Badge
                variant={item.change > 0 ? "default" : "secondary"}
                className={`text-[10px] ${
                  item.change > 0
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {item.change > 0 ? "+" : ""}
                {item.change}%
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Delivery Trends Widget
export const DeliveryTrendsWidget = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const values = [98.2, 97.8, 99.1, 98.5, 97.2, 99.4, 98.8];

  return (
    <WidgetCard title="Delivery Trends (7 Days)">
      <div className="flex items-end justify-between h-24 gap-1">
        {days.map((day, idx) => (
          <div key={day} className="flex flex-col items-center gap-1 flex-1">
            <div
              className="w-full bg-primary/80 rounded-t transition-all hover:bg-primary"
              style={{ height: `${(values[idx] - 95) * 15}px` }}
            />
            <span className="text-[10px] text-muted-foreground">{day}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 text-center">
        <span className="text-lg font-bold">98.4%</span>
        <span className="text-xs text-muted-foreground ml-1">avg delivery</span>
      </div>
    </WidgetCard>
  );
};

// Engagement Funnel Widget
export const EngagementFunnelWidget = () => {
  const stages = [
    { name: "Sent", value: 125000, pct: 100 },
    { name: "Delivered", value: 122500, pct: 98 },
    { name: "Opened", value: 67375, pct: 55 },
    { name: "Clicked", value: 18375, pct: 15 },
    { name: "Converted", value: 4900, pct: 4 },
  ];

  return (
    <WidgetCard title="Engagement Funnel">
      <div className="space-y-2">
        {stages.map((stage, idx) => (
          <div key={stage.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">{stage.name}</span>
              <span className="text-muted-foreground">
                {(stage.value / 1000).toFixed(1)}K ({stage.pct}%)
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${stage.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Response Rate Widget
export const ResponseRateWidget = () => (
  <WidgetCard title="Response Rate">
    <div className="text-center py-2">
      <div className="text-3xl font-bold text-primary">18.4%</div>
      <p className="text-xs text-muted-foreground mt-1">
        User reply rate across all channels
      </p>
      <div className="flex items-center justify-center gap-1 mt-2">
        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
        <span className="text-xs text-emerald-600">+2.3% vs last week</span>
      </div>
    </div>
  </WidgetCard>
);

// Active Campaigns Widget
export const ActiveCampaignsWidget = () => (
  <WidgetCard title="Active Campaigns">
    <div className="text-center py-2">
      <div className="text-3xl font-bold">12</div>
      <p className="text-xs text-muted-foreground mt-1">Currently running</p>
      <div className="flex justify-center gap-4 mt-3">
        <div className="text-center">
          <p className="text-lg font-semibold text-emerald-600">8</p>
          <p className="text-[10px] text-muted-foreground">On track</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-amber-600">4</p>
          <p className="text-[10px] text-muted-foreground">Needs attention</p>
        </div>
      </div>
    </div>
  </WidgetCard>
);

// Failed Deliveries Widget
export const FailedDeliveriesWidget = () => (
  <WidgetCard title="Failed Deliveries">
    <div className="text-center py-2">
      <div className="flex items-center justify-center gap-2">
        <AlertTriangle className="h-6 w-6 text-amber-500" />
        <span className="text-3xl font-bold text-amber-600">247</span>
      </div>
      <p className="text-xs text-muted-foreground mt-1">In last 24 hours</p>
      <Badge variant="outline" className="mt-2 text-[10px]">
        1.2% failure rate
      </Badge>
    </div>
  </WidgetCard>
);

// Budget Utilization Widget
export const BudgetUtilizationWidget = () => (
  <WidgetCard title="Budget Utilization">
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Monthly Budget</span>
        <span className="text-sm font-semibold">$5,000</span>
      </div>
      <Progress value={68} className="h-2" />
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">$3,400 used</span>
        <span className="text-emerald-600 font-medium">$1,600 remaining</span>
      </div>
      <p className="text-[10px] text-muted-foreground text-center">
        12 days left in billing cycle
      </p>
    </div>
  </WidgetCard>
);

// Audience Growth Widget
export const AudienceGrowthWidget = () => (
  <WidgetCard title="Audience Growth">
    <div className="space-y-3">
      <div className="text-center">
        <div className="text-2xl font-bold">45,230</div>
        <p className="text-xs text-muted-foreground">Total subscribers</p>
      </div>
      <div className="flex items-center justify-center gap-1">
        <TrendingUp className="h-4 w-4 text-emerald-500" />
        <span className="text-sm text-emerald-600 font-medium">+1,240</span>
        <span className="text-xs text-muted-foreground">this month</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-center text-xs">
        <div className="p-2 bg-muted/50 rounded">
          <p className="font-semibold">892</p>
          <p className="text-muted-foreground">New</p>
        </div>
        <div className="p-2 bg-muted/50 rounded">
          <p className="font-semibold">124</p>
          <p className="text-muted-foreground">Churned</p>
        </div>
      </div>
    </div>
  </WidgetCard>
);

// Geographic Distribution Widget
export const GeoDistributionWidget = () => {
  const regions = [
    { name: "North America", pct: 42 },
    { name: "Europe", pct: 28 },
    { name: "Asia Pacific", pct: 18 },
    { name: "Others", pct: 12 },
  ];

  return (
    <WidgetCard title="Geographic Distribution">
      <div className="space-y-2">
        {regions.map((region) => (
          <div key={region.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span>{region.name}</span>
              <span className="font-medium">{region.pct}%</span>
            </div>
            <Progress value={region.pct} className="h-1.5" />
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Device Breakdown Widget
export const DeviceBreakdownWidget = () => (
  <WidgetCard title="Device Breakdown">
    <div className="flex items-center justify-around py-2">
      <div className="text-center">
        <Smartphone className="h-6 w-6 mx-auto text-primary mb-1" />
        <p className="text-lg font-bold">78%</p>
        <p className="text-[10px] text-muted-foreground">Mobile</p>
      </div>
      <div className="h-12 w-px bg-border" />
      <div className="text-center">
        <Globe className="h-6 w-6 mx-auto text-muted-foreground mb-1" />
        <p className="text-lg font-bold">22%</p>
        <p className="text-[10px] text-muted-foreground">Desktop</p>
      </div>
    </div>
  </WidgetCard>
);

// Best Send Times Widget
export const BestSendTimesWidget = () => {
  const times = [
    { time: "9-10 AM", score: 92 },
    { time: "12-1 PM", score: 88 },
    { time: "6-7 PM", score: 85 },
    { time: "8-9 PM", score: 78 },
  ];

  return (
    <WidgetCard title="Best Send Times">
      <div className="space-y-2">
        {times.map((slot, idx) => (
          <div key={slot.time} className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-sm flex-1">{slot.time}</span>
            <div className="w-20">
              <Progress value={slot.score} className="h-1.5" />
            </div>
            <span className="text-xs font-medium w-8">{slot.score}%</span>
          </div>
        ))}
      </div>
    </WidgetCard>
  );
};

// Weekly Summary Widget
export const WeeklySummaryWidget = () => (
  <WidgetCard title="Weekly Summary">
    <div className="grid grid-cols-2 gap-3">
      <div className="p-3 bg-emerald-50 rounded-lg text-center">
        <Send className="h-5 w-5 mx-auto text-emerald-600 mb-1" />
        <p className="text-lg font-bold text-emerald-700">125K</p>
        <p className="text-[10px] text-emerald-600">Messages Sent</p>
      </div>
      <div className="p-3 bg-blue-50 rounded-lg text-center">
        <Target className="h-5 w-5 mx-auto text-blue-600 mb-1" />
        <p className="text-lg font-bold text-blue-700">67.5K</p>
        <p className="text-[10px] text-blue-600">Engaged Users</p>
      </div>
      <div className="p-3 bg-purple-50 rounded-lg text-center">
        <DollarSign className="h-5 w-5 mx-auto text-purple-600 mb-1" />
        <p className="text-lg font-bold text-purple-700">$12.4K</p>
        <p className="text-[10px] text-purple-600">Revenue Attributed</p>
      </div>
      <div className="p-3 bg-amber-50 rounded-lg text-center">
        <Users className="h-5 w-5 mx-auto text-amber-600 mb-1" />
        <p className="text-lg font-bold text-amber-700">892</p>
        <p className="text-[10px] text-amber-600">New Subscribers</p>
      </div>
    </div>
  </WidgetCard>
);

// Widget renderer map
export const widgetComponents: Record<string, React.FC> = {
  "top-campaigns": TopCampaignsWidget,
  "top-templates": TopTemplatesWidget,
  "channel-performance": ChannelPerformanceWidget,
  "top-engagements": TopEngagementsWidget,
  "delivery-trends": DeliveryTrendsWidget,
  "engagement-funnel": EngagementFunnelWidget,
  "response-rate": ResponseRateWidget,
  "active-campaigns": ActiveCampaignsWidget,
  "failed-deliveries": FailedDeliveriesWidget,
  "budget-utilization": BudgetUtilizationWidget,
  "audience-growth": AudienceGrowthWidget,
  "geo-distribution": GeoDistributionWidget,
  "device-breakdown": DeviceBreakdownWidget,
  "best-send-times": BestSendTimesWidget,
  "weekly-summary": WeeklySummaryWidget,
};
