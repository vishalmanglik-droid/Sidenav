import { Send, MessageSquare, Clock, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const broadcastData = {
  activeCampaigns: 8,
  scheduledCampaigns: 5,
  pendingApprovals: 3,
  channels: [
    { name: "SMS", sent: 45200, delivered: 44100, rate: 97.6 },
    { name: "WhatsApp", sent: 28400, delivered: 28100, rate: 98.9 },
    { name: "RCS", sent: 5600, delivered: 5450, rate: 97.3 },
  ],
  recentCampaigns: [
    { name: "Summer Sale Promo", status: "active", sent: 12450, channel: "SMS" },
    { name: "Cart Recovery", status: "scheduled", sent: 0, channel: "WhatsApp" },
  ],
};

export const BroadcastSummaryWidget = () => {
  const totalSent = broadcastData.channels.reduce((acc, ch) => acc + ch.sent, 0);
  const totalDelivered = broadcastData.channels.reduce((acc, ch) => acc + ch.delivered, 0);
  const overallRate = ((totalDelivered / totalSent) * 100).toFixed(1);

  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Send className="w-4 h-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Broadcast</CardTitle>
              <p className="text-[10px] text-muted-foreground">Campaign & messaging overview</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2 bg-muted/30 rounded-lg">
            <p className="text-lg font-semibold text-foreground">{broadcastData.activeCampaigns}</p>
            <p className="text-[10px] text-muted-foreground">Active</p>
          </div>
          <div className="text-center p-2 bg-muted/30 rounded-lg">
            <p className="text-lg font-semibold text-foreground">{broadcastData.scheduledCampaigns}</p>
            <p className="text-[10px] text-muted-foreground">Scheduled</p>
          </div>
          <div className="text-center p-2 bg-warning/10 rounded-lg">
            <p className="text-lg font-semibold text-warning-foreground">{broadcastData.pendingApprovals}</p>
            <p className="text-[10px] text-muted-foreground">Pending</p>
          </div>
        </div>

        {/* Channel Performance */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Channel Delivery</p>
            <p className="text-xs font-medium text-success-foreground">{overallRate}% overall</p>
          </div>
          {broadcastData.channels.map((channel, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground w-16">{channel.name}</span>
              <Progress value={channel.rate} className="h-1.5 flex-1" />
              <span className="text-[10px] font-medium text-foreground w-10 text-right">{channel.rate}%</span>
            </div>
          ))}
        </div>

        {/* Recent Campaigns */}
        <div className="space-y-1.5">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Recent Campaigns</p>
          {broadcastData.recentCampaigns.map((campaign, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-1.5 px-2 bg-muted/20 rounded-md hover:bg-muted/40 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                {campaign.status === "active" ? (
                  <CheckCircle2 className="w-3 h-3 text-success-foreground" />
                ) : (
                  <Clock className="w-3 h-3 text-muted-foreground" />
                )}
                <span className="text-xs text-foreground">{campaign.name}</span>
                <Badge variant="outline" className="text-[8px] px-1 h-3.5">
                  {campaign.channel}
                </Badge>
              </div>
              <span className="text-[10px] text-muted-foreground">
                {campaign.sent > 0 ? `${(campaign.sent / 1000).toFixed(1)}K sent` : "Scheduled"}
              </span>
            </div>
          ))}
        </div>

        {/* Quick Action */}
        <Button size="sm" className="w-full h-8 text-xs gap-1.5">
          <MessageSquare className="w-3.5 h-3.5" />
          New Campaign
        </Button>
      </CardContent>
    </Card>
  );
};
