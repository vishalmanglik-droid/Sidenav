import { CreditCard, ArrowUpRight, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const billingData = {
  balance: 2450,
  usedThisMonth: 1830,
  limit: 5000,
  nextInvoice: "Jan 15, 2026",
  nextAmount: 1200,
  lowCreditsWarning: true,
};

export const BillingCreditsWidget = () => {
  const usagePercent = (billingData.usedThisMonth / billingData.limit) * 100;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <CreditCard className="w-3.5 h-3.5 text-primary" />
            </div>
            <CardTitle className="text-sm font-semibold">Billing & Credits</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {billingData.lowCreditsWarning && (
          <div className="flex items-center gap-2 p-2 mb-3 bg-warning/10 border border-warning/20 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-warning-foreground" />
            <span className="text-[10px] text-warning-foreground">Credits running low</span>
          </div>
        )}

        <div className="flex items-baseline justify-between mb-3">
          <div>
            <p className="text-2xl font-semibold text-foreground">
              ${billingData.balance.toLocaleString()}
            </p>
            <p className="text-[10px] text-muted-foreground">available balance</p>
          </div>
          <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
            Add Credits
            <ArrowUpRight className="w-3 h-3" />
          </Button>
        </div>

        <div className="space-y-2">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                usagePercent > 80 ? "bg-warning" : "bg-primary"
              }`}
              style={{ width: `${usagePercent}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>${billingData.usedThisMonth.toLocaleString()} used</span>
            <span>${billingData.limit.toLocaleString()} limit</span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
          <span className="text-[10px] text-muted-foreground">Next invoice</span>
          <div className="text-right">
            <p className="text-xs font-medium text-foreground">${billingData.nextAmount}</p>
            <p className="text-[10px] text-muted-foreground">{billingData.nextInvoice}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
