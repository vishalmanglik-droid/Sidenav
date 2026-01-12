import { TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const performanceData = {
  period: "Last 7 days",
  metrics: [
    { name: "Delivery Rate", value: "98.2%", trend: 0.5, trendUp: true },
    { name: "Open Rate", value: "42.8%", trend: 3.2, trendUp: true },
    { name: "Click Rate", value: "8.4%", trend: 1.1, trendUp: false },
    { name: "Conversion", value: "2.1%", trend: 0.3, trendUp: true },
  ],
  topCampaigns: [
    { name: "Summer Sale Promo", channel: "SMS", engagement: "12.4%" },
    { name: "Cart Recovery", channel: "WhatsApp", engagement: "28.6%" },
    { name: "New Product Launch", channel: "RCS", engagement: "15.2%" },
  ],
};

export const PerformanceSnapshotWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Performance Snapshot</CardTitle>
              <p className="text-xs text-muted-foreground">{performanceData.period}</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {performanceData.metrics.map((metric, idx) => (
            <div key={idx} className="p-3 bg-muted/30 rounded-lg">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                {metric.name}
              </p>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-lg font-semibold text-foreground">{metric.value}</span>
                <span
                  className={`flex items-center text-[10px] font-medium ${
                    metric.trendUp ? "text-success-foreground" : "text-destructive"
                  }`}
                >
                  {metric.trendUp ? (
                    <ArrowUpRight className="w-2.5 h-2.5" />
                  ) : (
                    <ArrowDownRight className="w-2.5 h-2.5" />
                  )}
                  {metric.trend}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Top Campaigns */}
        <div className="pt-3 border-t border-border">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide mb-2">
            Top Performing Campaigns
          </p>
          <div className="space-y-2">
            {performanceData.topCampaigns.map((campaign, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2 px-3 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-foreground">{campaign.name}</span>
                  <Badge variant="outline" className="text-[8px] px-1.5 h-4">
                    {campaign.channel}
                  </Badge>
                </div>
                <span className="text-xs font-semibold text-success-foreground">
                  {campaign.engagement}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
