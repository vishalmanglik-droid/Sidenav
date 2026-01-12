import { 
  Send, 
  Users, 
  FileText, 
  Zap, 
  BarChart3, 
  Settings,
  Plus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const quickActions = [
  {
    label: "New Campaign",
    icon: Send,
    description: "Create a broadcast",
    color: "bg-primary/10 text-primary hover:bg-primary/20",
  },
  {
    label: "Create Segment",
    icon: Users,
    description: "Build an audience",
    color: "bg-info/15 text-info-foreground hover:bg-info/25",
  },
  {
    label: "New Template",
    icon: FileText,
    description: "Design a message",
    color: "bg-success/10 text-success-foreground hover:bg-success/20",
  },
  {
    label: "Build Flow",
    icon: Zap,
    description: "Automate messaging",
    color: "bg-warning/10 text-warning-foreground hover:bg-warning/20",
  },
  {
    label: "View Reports",
    icon: BarChart3,
    description: "Analyze performance",
    color: "bg-muted text-muted-foreground hover:bg-muted/80",
  },
  {
    label: "Settings",
    icon: Settings,
    description: "Configure platform",
    color: "bg-muted text-muted-foreground hover:bg-muted/80",
  },
];

export const QuickActionsWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Plus className="w-3.5 h-3.5 text-primary" />
          </div>
          <CardTitle className="text-sm font-semibold">Quick Actions</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              className={`flex items-center gap-2.5 p-2.5 rounded-lg transition-colors cursor-pointer text-left ${action.color}`}
            >
              <div className="w-8 h-8 rounded-md bg-background/50 flex items-center justify-center flex-shrink-0">
                <action.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{action.label}</p>
                <p className="text-[10px] opacity-70 truncate">{action.description}</p>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
