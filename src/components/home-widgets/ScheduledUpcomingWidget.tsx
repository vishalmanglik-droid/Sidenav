import { Calendar, Clock, MessageSquare, Phone, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const scheduledItems = [
  {
    name: "Weekly Newsletter",
    channel: "SMS",
    icon: MessageSquare,
    scheduledFor: "Today, 2:00 PM",
    audience: "12,450",
    status: "scheduled",
  },
  {
    name: "Flash Sale Alert",
    channel: "WhatsApp",
    icon: Phone,
    scheduledFor: "Tomorrow, 10:00 AM",
    audience: "8,200",
    status: "scheduled",
  },
  {
    name: "Product Launch",
    channel: "RCS",
    icon: Zap,
    scheduledFor: "Jan 10, 9:00 AM",
    audience: "5,680",
    status: "pending-approval",
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "scheduled":
      return (
        <Badge variant="outline" className="text-[8px] px-1.5 h-4 bg-success/10 text-success-foreground border-success/20">
          Scheduled
        </Badge>
      );
    case "pending-approval":
      return (
        <Badge variant="outline" className="text-[8px] px-1.5 h-4 bg-warning/10 text-warning-foreground border-warning/20">
          Pending
        </Badge>
      );
    default:
      return null;
  }
};

export const ScheduledUpcomingWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-info/20 flex items-center justify-center">
              <Calendar className="w-3.5 h-3.5 text-info-foreground" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Scheduled & Upcoming</CardTitle>
              <p className="text-[10px] text-muted-foreground">{scheduledItems.length} campaigns queued</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {scheduledItems.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center">
                <item.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-foreground">{item.name}</span>
                  {getStatusBadge(item.status)}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {item.scheduledFor}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    • {item.audience} recipients
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
