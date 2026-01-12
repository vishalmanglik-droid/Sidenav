import { Bell, Megaphone, Wrench, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const announcements = [
  { type: "feature", title: "RCS Rich Cards now available", date: "Jan 5", icon: Sparkles },
  { type: "maintenance", title: "Scheduled maintenance Jan 12", date: "Jan 3", icon: Wrench },
  { type: "update", title: "WhatsApp API v2.4 released", date: "Dec 28", icon: Megaphone },
];

const getTypeBadge = (type: string) => {
  switch (type) {
    case "feature":
      return <Badge variant="outline" className="text-[8px] px-1.5 h-4 bg-success/10 text-success-foreground border-success/20">New</Badge>;
    case "maintenance":
      return <Badge variant="outline" className="text-[8px] px-1.5 h-4 bg-warning/10 text-warning-foreground border-warning/20">Maintenance</Badge>;
    default:
      return <Badge variant="outline" className="text-[8px] px-1.5 h-4 bg-info/10 text-info-foreground border-info/20">Update</Badge>;
  }
};

export const AnnouncementsWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Bell className="w-3.5 h-3.5 text-primary" />
          </div>
          <CardTitle className="text-sm font-semibold">Announcements</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        {announcements.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 py-2 px-2 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded-md bg-muted flex items-center justify-center">
              <item.icon className="w-3 h-3 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-foreground truncate">{item.title}</span>
                {getTypeBadge(item.type)}
              </div>
              <p className="text-[10px] text-muted-foreground">{item.date}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
