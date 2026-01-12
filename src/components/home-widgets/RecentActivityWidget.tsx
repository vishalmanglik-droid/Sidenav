import { Clock, Send, UserPlus, Settings, FileEdit, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const recentActivities = [
  { type: "campaign", title: "Campaign 'Summer Promo' sent", user: "John D.", time: "5 min ago", icon: Send },
  { type: "user", title: "New team member invited", user: "Sarah M.", time: "1 hour ago", icon: UserPlus },
  { type: "template", title: "Template 'Welcome' updated", user: "Mike R.", time: "2 hours ago", icon: FileEdit },
  { type: "integration", title: "Shopify integration configured", user: "Admin", time: "3 hours ago", icon: Zap },
];

const getActivityColor = (type: string) => {
  switch (type) {
    case "campaign": return "bg-primary/10 text-primary";
    case "user": return "bg-success/10 text-success-foreground";
    case "template": return "bg-info/10 text-info-foreground";
    case "integration": return "bg-warning/10 text-warning-foreground";
    default: return "bg-muted text-muted-foreground";
  }
};

export const RecentActivityWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <CardTitle className="text-sm font-semibold">Recent Activity</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        {recentActivities.map((activity, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 py-2 px-2 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <div className={`w-6 h-6 rounded-md flex items-center justify-center ${getActivityColor(activity.type)}`}>
              <activity.icon className="w-3 h-3" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground truncate">{activity.title}</p>
              <p className="text-[10px] text-muted-foreground">{activity.user} • {activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
