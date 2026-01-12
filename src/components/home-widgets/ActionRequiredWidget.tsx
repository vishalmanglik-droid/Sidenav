import {
  AlertTriangle,
  CreditCard,
  FileCheck,
  Shield,
  RefreshCw,
  Target,
  Bell,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const actionableItems = [
  {
    type: "billing",
    title: "SMS Credits Low",
    description: "15% remaining — add credits to avoid disruption",
    time: "Just now",
    priority: "high",
    product: "Platform",
  },
  {
    type: "approval",
    title: "WhatsApp Templates Pending",
    description: "3 templates awaiting Meta review",
    time: "2h ago",
    priority: "high",
    product: "Broadcast",
  },
  {
    type: "compliance",
    title: "DND Violations Detected",
    description: "12 messages blocked in last 24h",
    time: "4h ago",
    priority: "medium",
    product: "Broadcast",
  },
  {
    type: "segment",
    title: "Segment Stale",
    description: "High-Value Customers needs refresh",
    time: "1d ago",
    priority: "medium",
    product: "Clarity",
  },
];

const getPriorityStyles = (priority: string) => {
  switch (priority) {
    case "high":
      return "bg-destructive/10 border-destructive/20";
    case "medium":
      return "bg-warning/10 border-warning/30";
    default:
      return "bg-muted/50 border-border";
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "billing":
      return <CreditCard className="w-4 h-4 text-destructive" />;
    case "approval":
      return <FileCheck className="w-4 h-4 text-warning-foreground" />;
    case "compliance":
      return <Shield className="w-4 h-4 text-warning-foreground" />;
    case "segment":
      return <RefreshCw className="w-4 h-4 text-info-foreground" />;
    case "campaign":
      return <Target className="w-4 h-4 text-muted-foreground" />;
    default:
      return <Bell className="w-4 h-4 text-muted-foreground" />;
  }
};

const getProductBadgeStyle = (product: string) => {
  switch (product) {
    case "Broadcast":
      return "bg-primary/10 text-primary border-primary/20";
    case "Clarity":
      return "bg-info/20 text-info-foreground border-info/30";
    case "Platform":
      return "bg-muted text-muted-foreground border-border";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

export const ActionRequiredWidget = () => {
  return (
    <Card className="h-fit">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Action Required</CardTitle>
              <p className="text-[10px] text-muted-foreground">{actionableItems.length} items</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {actionableItems.map((item, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg border ${getPriorityStyles(item.priority)} cursor-pointer hover:shadow-sm transition-all`}
          >
            <div className="flex items-start gap-2.5">
              <div className="mt-0.5">{getTypeIcon(item.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-xs font-medium text-foreground truncate">
                    {item.title}
                  </span>
                  <Badge
                    variant="outline"
                    className={`text-[8px] px-1 h-3.5 ${getProductBadgeStyle(item.product)}`}
                  >
                    {item.product}
                  </Badge>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <p className="text-[9px] text-muted-foreground/70 mt-1">{item.time}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
