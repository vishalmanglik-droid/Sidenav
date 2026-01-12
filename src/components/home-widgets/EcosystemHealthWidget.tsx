import { Activity, CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const channelHealth = [
  { name: "SMS", status: "operational", latency: "89ms", uptime: "99.98%" },
  { name: "WhatsApp", status: "operational", latency: "124ms", uptime: "99.95%" },
  { name: "RCS", status: "degraded", latency: "312ms", uptime: "98.72%" },
  { name: "API Gateway", status: "operational", latency: "45ms", uptime: "99.99%" },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case "operational":
      return <CheckCircle2 className="w-3.5 h-3.5 text-success-foreground" />;
    case "degraded":
      return <AlertCircle className="w-3.5 h-3.5 text-warning-foreground" />;
    case "outage":
      return <XCircle className="w-3.5 h-3.5 text-destructive" />;
    default:
      return <Activity className="w-3.5 h-3.5 text-muted-foreground" />;
  }
};

const getStatusBadgeStyle = (status: string) => {
  switch (status) {
    case "operational":
      return "bg-success/20 text-success-foreground";
    case "degraded":
      return "bg-warning/20 text-warning-foreground";
    case "outage":
      return "bg-destructive/20 text-destructive";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export const EcosystemHealthWidget = () => {
  const operationalCount = channelHealth.filter((c) => c.status === "operational").length;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-success/20 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-success-foreground" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">Ecosystem Health</CardTitle>
              <p className="text-[10px] text-muted-foreground">
                {operationalCount}/{channelHealth.length} systems operational
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {channelHealth.map((channel, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2 px-3 bg-muted/30 rounded-lg"
            >
              <div className="flex items-center gap-2">
                {getStatusIcon(channel.status)}
                <span className="text-xs font-medium text-foreground">{channel.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-medium text-foreground">{channel.latency}</p>
                  <p className="text-[10px] text-muted-foreground">latency</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-foreground">{channel.uptime}</p>
                  <p className="text-[10px] text-muted-foreground">uptime</p>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full capitalize ${getStatusBadgeStyle(channel.status)}`}
                >
                  {channel.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
