import {
  BarChart3,
  MessageSquare,
  Phone,
  Zap,
  Mail,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const consumptionData = {
  period: "This Month",
  totalSpend: 4280,
  spendTrend: 8.5,
  channels: [
    {
      name: "SMS",
      icon: MessageSquare,
      sent: 124500,
      delivered: 121200,
      trend: 8.2,
      trendUp: true,
      limit: 200000,
      spend: 1870,
    },
    {
      name: "WhatsApp",
      icon: Phone,
      sent: 89200,
      delivered: 88450,
      trend: 15.4,
      trendUp: true,
      limit: 150000,
      spend: 1784,
    },
    {
      name: "RCS",
      icon: Zap,
      sent: 12800,
      delivered: 12650,
      trend: 23.1,
      trendUp: true,
      limit: 50000,
      spend: 626,
    },
  ],
  upcoming: [
    { name: "Voice", icon: Phone, status: "Q2 2026" },
    { name: "Email", icon: Mail, status: "Q3 2026" },
  ],
};

const channelHealth = [
  { name: "SMS", status: "operational", latency: "89ms" },
  { name: "WhatsApp", status: "operational", latency: "124ms" },
  { name: "RCS", status: "degraded", latency: "312ms" },
  { name: "API Gateway", status: "operational", latency: "45ms" },
];

export const ConsumptionSpendWidget = () => {
  const deliveryRate =
    (consumptionData.channels.reduce((acc, ch) => acc + ch.delivered, 0) /
      consumptionData.channels.reduce((acc, ch) => acc + ch.sent, 0)) *
    100;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-success-foreground" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Consumption & Spend</CardTitle>
              <p className="text-xs text-muted-foreground">{consumptionData.period}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-semibold text-foreground">
              ${consumptionData.totalSpend.toLocaleString()}
            </p>
            <p className="text-xs text-success-foreground flex items-center justify-end gap-0.5">
              <ArrowUpRight className="w-3 h-3" />
              {consumptionData.spendTrend}% vs last month
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {consumptionData.channels.map((channel, idx) => (
            <div key={idx} className="p-4 bg-muted/30 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <channel.icon className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{channel.name}</span>
                </div>
                <span
                  className={`flex items-center text-xs font-medium ${
                    channel.trendUp ? "text-success-foreground" : "text-destructive"
                  }`}
                >
                  {channel.trendUp ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {channel.trend}%
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <p className="text-2xl font-semibold text-foreground">
                  {channel.sent.toLocaleString()}
                </p>
                <p className="text-sm font-medium text-muted-foreground">
                  ${channel.spend.toLocaleString()}
                </p>
              </div>

              <div className="space-y-1">
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${(channel.sent / channel.limit) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{((channel.sent / channel.limit) * 100).toFixed(0)}% used</span>
                  <span>{((channel.delivered / channel.sent) * 100).toFixed(1)}% delivered</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Channel Health Strip */}
        <div className="mt-5 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {channelHealth.map((channel, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      channel.status === "operational"
                        ? "bg-success"
                        : channel.status === "degraded"
                        ? "bg-warning"
                        : "bg-destructive"
                    }`}
                  />
                  <span className="text-xs text-muted-foreground">{channel.name}</span>
                  <span className="text-xs text-foreground font-medium">{channel.latency}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-foreground font-medium">2.8K</span>
                <span className="text-muted-foreground">active</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-foreground font-medium">{deliveryRate.toFixed(1)}%</span>
                <span className="text-muted-foreground">delivered</span>
              </div>
            </div>
          </div>

          {/* Upcoming Channels */}
          <div className="flex gap-2 mt-3">
            {consumptionData.upcoming.map((channel, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-muted/40 rounded-md border border-dashed border-border"
              >
                <channel.icon className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{channel.name}</span>
                <span className="text-[10px] text-muted-foreground/70">{channel.status}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
