import { Phone, Target, Gift, Sparkles, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const smartRecommendations = [
  {
    id: "add-whatsapp",
    type: "cross-sell",
    title: "Expand to WhatsApp",
    description: "Your SMS audience has 68% WhatsApp overlap. Reach them on their preferred channel.",
    metric: "+40% reach potential",
    cta: "Explore WhatsApp",
    icon: Phone,
    gradient: "from-emerald-500/10 to-teal-500/10",
    borderColor: "border-emerald-500/20",
    product: "Broadcast",
  },
  {
    id: "use-clarity",
    type: "cross-sell",
    title: "Smarter Targeting with Clarity",
    description: "You're sending to broad lists. CDP segments could improve CTR by 25%.",
    metric: "25% higher CTR",
    cta: "Try Clarity",
    icon: Target,
    gradient: "from-blue-500/10 to-indigo-500/10",
    borderColor: "border-blue-500/20",
    product: "Clarity",
  },
  {
    id: "volume-discount",
    type: "upsell",
    title: "Unlock Volume Savings",
    description: "You're at 62% of your limit. Upgrade to save 20% on messaging costs.",
    metric: "Save $856/mo",
    cta: "View Plans",
    icon: Gift,
    gradient: "from-amber-500/10 to-orange-500/10",
    borderColor: "border-amber-500/20",
    product: "Platform",
  },
];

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

export const RecommendedWidget = () => {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-primary" />
        <h2 className="text-sm font-semibold text-foreground">Recommended for You</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {smartRecommendations.map((rec) => (
          <Card
            key={rec.id}
            className={`overflow-hidden hover:shadow-md transition-all cursor-pointer group ${rec.borderColor}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${rec.gradient} opacity-50`} />
            <CardContent className="relative p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="w-8 h-8 rounded-lg bg-background/80 flex items-center justify-center">
                  <rec.icon className="w-4 h-4 text-foreground" />
                </div>
                <Badge
                  variant="outline"
                  className={`text-[9px] px-1.5 py-0 h-4 ${getProductBadgeStyle(rec.product)}`}
                >
                  {rec.product}
                </Badge>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-foreground">{rec.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {rec.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold text-success-foreground">{rec.metric}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-xs group-hover:bg-background/80"
                >
                  {rec.cta}
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
