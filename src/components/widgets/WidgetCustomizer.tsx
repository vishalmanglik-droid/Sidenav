import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Settings2, Check } from "lucide-react";
import {
  widgetRegistry,
  categoryLabels,
  type WidgetConfig,
} from "./WidgetRegistry";

interface WidgetCustomizerProps {
  enabledWidgets: string[];
  onWidgetsChange: (widgets: string[]) => void;
}

export const WidgetCustomizer = ({
  enabledWidgets,
  onWidgetsChange,
}: WidgetCustomizerProps) => {
  const [open, setOpen] = useState(false);
  const [localWidgets, setLocalWidgets] = useState<string[]>(enabledWidgets);

  const handleToggle = (widgetId: string) => {
    setLocalWidgets((prev) =>
      prev.includes(widgetId)
        ? prev.filter((id) => id !== widgetId)
        : [...prev, widgetId]
    );
  };

  const handleSave = () => {
    onWidgetsChange(localWidgets);
    setOpen(false);
  };

  const handleReset = () => {
    const defaults = widgetRegistry
      .filter((w) => w.defaultEnabled)
      .map((w) => w.id);
    setLocalWidgets(defaults);
  };

  const groupedWidgets = widgetRegistry.reduce((acc, widget) => {
    if (!acc[widget.category]) {
      acc[widget.category] = [];
    }
    acc[widget.category].push(widget);
    return acc;
  }, {} as Record<string, WidgetConfig[]>);

  const getSizeBadge = (size: WidgetConfig["size"]) => {
    const colors = {
      small: "bg-slate-100 text-slate-600",
      medium: "bg-blue-100 text-blue-600",
      large: "bg-purple-100 text-purple-600",
    };
    return colors[size];
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Settings2 className="h-4 w-4" />
          Customize
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings2 className="h-5 w-5" />
            Customize Dashboard Widgets
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-6 py-4">
            {Object.entries(groupedWidgets).map(([category, widgets]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  {categoryLabels[category as WidgetConfig["category"]]}
                  <Badge variant="secondary" className="text-[10px]">
                    {widgets.filter((w) => localWidgets.includes(w.id)).length}/
                    {widgets.length}
                  </Badge>
                </h3>
                <div className="space-y-2">
                  {widgets.map((widget) => {
                    const isEnabled = localWidgets.includes(widget.id);
                    return (
                      <div
                        key={widget.id}
                        className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                          isEnabled
                            ? "bg-primary/5 border-primary/20"
                            : "bg-muted/30 border-border"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-md ${
                              isEnabled
                                ? "bg-primary/10 text-primary"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            <widget.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium">
                                {widget.name}
                              </p>
                              <Badge
                                variant="outline"
                                className={`text-[9px] px-1.5 py-0 ${getSizeBadge(
                                  widget.size
                                )}`}
                              >
                                {widget.size}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {widget.description}
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={isEnabled}
                          onCheckedChange={() => handleToggle(widget.id)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            Reset to defaults
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" className="gap-2" onClick={handleSave}>
              <Check className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
