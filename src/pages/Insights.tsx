import { useState, useEffect } from "react";
import { BarChart3 } from "lucide-react";
import AIInsightsPanel from "@/components/AIInsightsPanel";
import { WidgetCustomizer } from "@/components/widgets/WidgetCustomizer";
import { widgetRegistry, getDefaultEnabledWidgets } from "@/components/widgets/WidgetRegistry";
import { widgetComponents } from "@/components/widgets/InsightWidgets";

const Insights = () => {
  const [enabledWidgets, setEnabledWidgets] = useState<string[]>(() => {
    const saved = localStorage.getItem("broadcast-insights-widgets");
    if (saved) {
      const parsed = JSON.parse(saved);
      // If saved array is empty, use defaults
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
    return getDefaultEnabledWidgets();
  });

  // Persist widget selection
  useEffect(() => {
    localStorage.setItem("broadcast-insights-widgets", JSON.stringify(enabledWidgets));
  }, [enabledWidgets]);

  // Get widget size class for grid layout
  const getWidgetSizeClass = (widgetId: string) => {
    const widget = widgetRegistry.find((w) => w.id === widgetId);
    if (!widget) return "";
    switch (widget.size) {
      case "large":
        return "col-span-2";
      case "small":
        return "col-span-1";
      default:
        return "col-span-1";
    }
  };

  // Render enabled widgets
  const renderWidgets = () => {
    return enabledWidgets.map((widgetId) => {
      const WidgetComponent = widgetComponents[widgetId];
      if (!WidgetComponent) return null;
      return (
        <div key={widgetId} className={getWidgetSizeClass(widgetId)}>
          <WidgetComponent />
        </div>
      );
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </div>
          <h1 className="text-lg font-medium text-foreground">Insights</h1>
        </div>
        <WidgetCustomizer
          enabledWidgets={enabledWidgets}
          onWidgetsChange={setEnabledWidgets}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-h-0">
        {/* Content Area (75%) */}
        <div className="flex-1 flex flex-col min-w-0 overflow-auto px-6 py-6">
          {enabledWidgets.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {renderWidgets()}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <BarChart3 className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">No widgets enabled</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add widgets to customize your dashboard view
              </p>
              <WidgetCustomizer
                enabledWidgets={enabledWidgets}
                onWidgetsChange={setEnabledWidgets}
              />
            </div>
          )}
        </div>

        {/* AI Insights Panel (25%) */}
        <AIInsightsPanel className="w-[280px] flex-shrink-0" />
      </div>
    </div>
  );
};

export default Insights;
