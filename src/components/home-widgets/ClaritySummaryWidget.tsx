import { Users, Activity, Layers, RefreshCw, AlertCircle, ArrowRight, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const clarityData = {
  totalCustomers: 284500,
  newThisWeek: 3420,
  activeSegments: 24,
  staleSegments: 3,
  recentEvents: [
    { name: "purchase_completed", count: 1250, trend: 12.4 },
    { name: "cart_abandoned", count: 890, trend: -5.2 },
    { name: "page_viewed", count: 45200, trend: 8.1 },
  ],
  segmentAlerts: [
    { name: "High-Value Customers", issue: "Needs refresh", daysSinceUpdate: 7 },
    { name: "Churned Users", issue: "Population dropped 15%", daysSinceUpdate: 2 },
  ],
};

export const ClaritySummaryWidget = () => {
  return (
    <Card className="border-l-4 border-l-info">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-info/15 flex items-center justify-center">
              <Users className="w-4 h-4 text-info-foreground" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Clarity</CardTitle>
              <p className="text-[10px] text-muted-foreground">Customer data & segments</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Customer Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-muted/30 rounded-lg">
            <p className="text-xl font-semibold text-foreground">
              {(clarityData.totalCustomers / 1000).toFixed(1)}K
            </p>
            <p className="text-[10px] text-muted-foreground">Total Customers</p>
            <p className="text-[10px] text-success-foreground mt-0.5">
              +{clarityData.newThisWeek.toLocaleString()} this week
            </p>
          </div>
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="flex items-baseline gap-1">
              <p className="text-xl font-semibold text-foreground">{clarityData.activeSegments}</p>
              {clarityData.staleSegments > 0 && (
                <Badge variant="outline" className="text-[8px] px-1 h-3.5 bg-warning/10 text-warning-foreground border-warning/30">
                  {clarityData.staleSegments} stale
                </Badge>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground">Active Segments</p>
          </div>
        </div>

        {/* Event Stream */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-muted-foreground" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Recent Events</p>
          </div>
          <div className="space-y-1">
            {clarityData.recentEvents.map((event, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-1.5 px-2 bg-muted/20 rounded-md"
              >
                <span className="text-xs text-foreground font-mono">{event.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">
                    {event.count > 1000 ? `${(event.count / 1000).toFixed(1)}K` : event.count}
                  </span>
                  <span
                    className={`text-[10px] font-medium flex items-center gap-0.5 ${
                      event.trend >= 0 ? "text-success-foreground" : "text-destructive"
                    }`}
                  >
                    <TrendingUp className={`w-2.5 h-2.5 ${event.trend < 0 ? "rotate-180" : ""}`} />
                    {Math.abs(event.trend)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Segment Alerts */}
        {clarityData.segmentAlerts.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <AlertCircle className="w-3 h-3 text-warning-foreground" />
              <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Segment Alerts</p>
            </div>
            {clarityData.segmentAlerts.map((alert, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-1.5 px-2 bg-warning/5 border border-warning/20 rounded-md cursor-pointer hover:bg-warning/10 transition-colors"
              >
                <div>
                  <p className="text-xs text-foreground">{alert.name}</p>
                  <p className="text-[10px] text-muted-foreground">{alert.issue}</p>
                </div>
                <Button variant="ghost" size="sm" className="h-6 text-[10px] gap-1">
                  <RefreshCw className="w-2.5 h-2.5" />
                  Refresh
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Quick Action */}
        <Button variant="outline" size="sm" className="w-full h-8 text-xs gap-1.5">
          <Layers className="w-3.5 h-3.5" />
          Create Segment
        </Button>
      </CardContent>
    </Card>
  );
};
