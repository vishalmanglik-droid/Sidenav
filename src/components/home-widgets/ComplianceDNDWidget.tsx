import { Shield, AlertTriangle, CheckCircle2, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const complianceData = {
  dndViolations: 12,
  optOutRate: 0.8,
  optOutTrend: -0.2,
  consentHealth: 98.2,
  blockedLast24h: 145,
  totalOptOuts: 1240,
};

export const ComplianceDNDWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-warning/20 flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-warning-foreground" />
            </div>
            <CardTitle className="text-sm font-semibold">Compliance & DND</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {complianceData.dndViolations > 0 && (
          <div className="flex items-center gap-2 p-2 mb-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            <span className="text-[10px] text-destructive">
              {complianceData.dndViolations} DND violations in last 24h
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="p-2 bg-muted/30 rounded-lg">
            <p className="text-[10px] text-muted-foreground">Opt-out Rate</p>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-semibold text-foreground">
                {complianceData.optOutRate}%
              </span>
              <span className="text-[10px] text-success-foreground flex items-center">
                <TrendingDown className="w-2.5 h-2.5" />
                {Math.abs(complianceData.optOutTrend)}%
              </span>
            </div>
          </div>
          <div className="p-2 bg-muted/30 rounded-lg">
            <p className="text-[10px] text-muted-foreground">Consent Health</p>
            <div className="flex items-center gap-1">
              <span className="text-lg font-semibold text-foreground">
                {complianceData.consentHealth}%
              </span>
              <CheckCircle2 className="w-3.5 h-3.5 text-success-foreground" />
            </div>
          </div>
        </div>

        <div className="flex justify-between text-[10px] text-muted-foreground pt-2 border-t border-border">
          <span>{complianceData.blockedLast24h} blocked (24h)</span>
          <span>{complianceData.totalOptOuts.toLocaleString()} total opt-outs</span>
        </div>
      </CardContent>
    </Card>
  );
};
