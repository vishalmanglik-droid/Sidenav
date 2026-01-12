import { ConsumptionSpendWidget } from "./ConsumptionSpendWidget";
import { EcosystemHealthWidget } from "./EcosystemHealthWidget";
import { PerformanceSnapshotWidget } from "./PerformanceSnapshotWidget";
import { ActionRequiredWidget } from "./ActionRequiredWidget";
import { ScheduledUpcomingWidget } from "./ScheduledUpcomingWidget";
import { RecentActivityWidget } from "./RecentActivityWidget";
import { ComplianceDNDWidget } from "./ComplianceDNDWidget";
import { BillingCreditsWidget } from "./BillingCreditsWidget";
import { RecommendedWidget } from "./RecommendedWidget";
import { QuickReferenceWidget } from "./QuickReferenceWidget";
import { TeamAccessWidget } from "./TeamAccessWidget";
import { AnnouncementsWidget } from "./AnnouncementsWidget";
import { BroadcastSummaryWidget } from "./BroadcastSummaryWidget";
import { ClaritySummaryWidget } from "./ClaritySummaryWidget";
import { QuickActionsWidget } from "./QuickActionsWidget";

export const homeWidgetComponents: Record<string, React.FC> = {
  "broadcast-summary": BroadcastSummaryWidget,
  "clarity-summary": ClaritySummaryWidget,
  "quick-actions": QuickActionsWidget,
  "consumption-spend": ConsumptionSpendWidget,
  "ecosystem-health": EcosystemHealthWidget,
  "performance-snapshot": PerformanceSnapshotWidget,
  "action-required": ActionRequiredWidget,
  "scheduled-upcoming": ScheduledUpcomingWidget,
  "recent-activity": RecentActivityWidget,
  "compliance-dnd": ComplianceDNDWidget,
  "billing-credits": BillingCreditsWidget,
  "recommended-for-you": RecommendedWidget,
  "quick-reference": QuickReferenceWidget,
  "team-access": TeamAccessWidget,
  "announcements": AnnouncementsWidget,
};
