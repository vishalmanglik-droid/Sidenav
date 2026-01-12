import { useState, useEffect, useMemo } from "react";
import { Home } from "lucide-react";
import {
  homeWidgetRegistry,
  getDefaultWidgetsForPersona,
  getWidgetById,
  categoryLabels,
  type UserPersona,
  type WidgetCategory,
} from "./home-widgets/HomeWidgetRegistry";
import { HomeWidgetCustomizer } from "./home-widgets/HomeWidgetCustomizer";
import { homeWidgetComponents } from "./home-widgets/HomeWidgets";

export const HomeDashboard = () => {
  const persona: UserPersona = "owner";

  const [enabledWidgets, setEnabledWidgets] = useState<string[]>(() => {
    const saved = localStorage.getItem("home-dashboard-widgets");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
    return getDefaultWidgetsForPersona(persona);
  });

  useEffect(() => {
    localStorage.setItem("home-dashboard-widgets", JSON.stringify(enabledWidgets));
  }, [enabledWidgets]);

  // Separate fixed-right widgets from grid widgets
  const fixedRightWidgets = enabledWidgets.filter((id) => {
    const widget = getWidgetById(id);
    return widget?.size === "fixed-right";
  });

  const gridWidgets = enabledWidgets.filter((id) => {
    const widget = getWidgetById(id);
    return widget?.size !== "fixed-right";
  });

  // Group widgets by category, respecting user's order within enabledWidgets
  const widgetsByCategory = useMemo(() => {
    const categoryOrder: WidgetCategory[] = ["insights", "operations", "commerce", "resources"];
    const grouped = new Map<WidgetCategory, string[]>();
    
    categoryOrder.forEach(cat => grouped.set(cat, []));
    
    // Respect the order from enabledWidgets (user's custom order)
    gridWidgets.forEach(widgetId => {
      const widget = getWidgetById(widgetId);
      if (widget) {
        grouped.get(widget.category)?.push(widgetId);
      }
    });
    
    return categoryOrder
      .map(cat => ({ category: cat, widgets: grouped.get(cat) || [] }))
      .filter(g => g.widgets.length > 0);
  }, [gridWidgets]);

  // Large widgets span full width, medium spans 2 cols, small spans 1
  const getWidgetSizeClass = (widgetId: string) => {
    const widget = getWidgetById(widgetId);
    if (!widget) return "col-span-1";
    switch (widget.size) {
      case "large":
        return "col-span-1 sm:col-span-2 lg:col-span-3";
      case "medium":
        return "col-span-1 lg:col-span-2";
      case "small":
        return "col-span-1";
      default:
        return "col-span-1";
    }
  };

  const renderWidget = (widgetId: string) => {
    const WidgetComponent = homeWidgetComponents[widgetId];
    if (!WidgetComponent) return null;
    return <WidgetComponent />;
  };

  return (
    <div className="flex gap-6 h-full">
      {/* Main Content Area */}
      <div className="flex-1 min-w-0 space-y-8">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-foreground">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Your helo.ai ecosystem at a glance</p>
          </div>
          <HomeWidgetCustomizer
            enabledWidgets={enabledWidgets}
            onWidgetsChange={setEnabledWidgets}
            persona={persona}
          />
        </div>

        {/* Widgets by Category */}
        {widgetsByCategory.length > 0 ? (
          <div className="space-y-6">
            {widgetsByCategory.map(({ category, widgets }) => (
              <section key={category}>
                {/* Section Header */}
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {categoryLabels[category]}
                  </h2>
                  <div className="flex-1 h-px bg-border" />
                </div>
                
                {/* Widget Grid - 3 columns */}
                <div className="grid grid-cols-3 gap-4">
                  {widgets.map((widgetId) => (
                    <div key={widgetId} className={getWidgetSizeClass(widgetId)}>
                      {renderWidget(widgetId)}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Home className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No widgets enabled</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Customize your dashboard to add widgets
            </p>
            <HomeWidgetCustomizer
              enabledWidgets={enabledWidgets}
              onWidgetsChange={setEnabledWidgets}
              persona={persona}
            />
          </div>
        )}
      </div>

      {/* Right Fixed Panel */}
      {fixedRightWidgets.length > 0 && (
        <div className="w-64 flex-shrink-0">
          <div className="sticky top-6 space-y-4">
            {fixedRightWidgets.map((widgetId) => (
              <div key={widgetId}>{renderWidget(widgetId)}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
