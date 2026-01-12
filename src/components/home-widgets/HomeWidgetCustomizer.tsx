import { useState } from "react";
import { Settings2, RotateCcw, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  homeWidgetRegistry,
  categoryLabels,
  priorityLabels,
  getWidgetsForPersona,
  getDefaultWidgetsForPersona,
  type UserPersona,
  type WidgetCategory,
} from "./HomeWidgetRegistry";

interface HomeWidgetCustomizerProps {
  enabledWidgets: string[];
  onWidgetsChange: (widgets: string[]) => void;
  persona: UserPersona;
}

export const HomeWidgetCustomizer = ({
  enabledWidgets,
  onWidgetsChange,
  persona,
}: HomeWidgetCustomizerProps) => {
  const [open, setOpen] = useState(false);
  const [localSelection, setLocalSelection] = useState<string[]>(enabledWidgets);

  const availableWidgets = getWidgetsForPersona(persona);

  const handleToggle = (widgetId: string) => {
    setLocalSelection((prev) =>
      prev.includes(widgetId)
        ? prev.filter((id) => id !== widgetId)
        : [...prev, widgetId]
    );
  };

  const handleMoveUp = (widgetId: string) => {
    setLocalSelection((prev) => {
      const index = prev.indexOf(widgetId);
      if (index <= 0) return prev;
      const newArr = [...prev];
      [newArr[index - 1], newArr[index]] = [newArr[index], newArr[index - 1]];
      return newArr;
    });
  };

  const handleMoveDown = (widgetId: string) => {
    setLocalSelection((prev) => {
      const index = prev.indexOf(widgetId);
      if (index === -1 || index >= prev.length - 1) return prev;
      const newArr = [...prev];
      [newArr[index], newArr[index + 1]] = [newArr[index + 1], newArr[index]];
      return newArr;
    });
  };

  const handleSave = () => {
    onWidgetsChange(localSelection);
    setOpen(false);
  };

  const handleReset = () => {
    setLocalSelection(getDefaultWidgetsForPersona(persona));
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      setLocalSelection(enabledWidgets);
    }
  };

  // Group available widgets by category for display
  const widgetsByCategory = availableWidgets.reduce(
    (acc, widget) => {
      if (!acc[widget.category]) {
        acc[widget.category] = [];
      }
      acc[widget.category].push(widget);
      return acc;
    },
    {} as Record<WidgetCategory, typeof availableWidgets>
  );

  const getPriorityBadgeStyle = (priority: 1 | 2 | 3) => {
    switch (priority) {
      case 1:
        return "bg-primary/10 text-primary border-primary/20";
      case 2:
        return "bg-info/20 text-info-foreground border-info/30";
      case 3:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getAccessBadge = (widgetId: string) => {
    const widget = homeWidgetRegistry.find((w) => w.id === widgetId);
    if (!widget) return null;
    const access = widget.personaAccess[persona];
    if (access === "filtered") {
      return (
        <Badge variant="outline" className="text-[9px] px-1 h-4 bg-warning/10 text-warning-foreground border-warning/30">
          Filtered
        </Badge>
      );
    }
    if (access === "view-only") {
      return (
        <Badge variant="outline" className="text-[9px] px-1 h-4 bg-muted text-muted-foreground">
          View Only
        </Badge>
      );
    }
    return null;
  };

  const getWidgetPosition = (widgetId: string) => {
    const index = localSelection.indexOf(widgetId);
    return index === -1 ? null : index + 1;
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1.5 relative z-10">
          <Settings2 className="h-3.5 w-3.5" />
          <span className="text-xs">Customize</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-sm font-semibold">Customize Dashboard</DialogTitle>
          <DialogDescription className="text-xs">
            Toggle widgets and use arrows to reorder them.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[400px] pr-4">
          <div className="space-y-5">
            {(Object.keys(widgetsByCategory) as WidgetCategory[]).map((category) => (
              <div key={category}>
                <h4 className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  {categoryLabels[category]}
                </h4>
                <div className="space-y-1">
                  {widgetsByCategory[category].map((widget) => {
                    const isEnabled = localSelection.includes(widget.id);
                    const position = getWidgetPosition(widget.id);
                    
                    return (
                      <div
                        key={widget.id}
                        className={`flex items-center justify-between py-2 px-2 rounded-lg transition-colors ${
                          isEnabled ? "bg-muted/50" : "hover:bg-muted/30"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                          {/* Position & Reorder Controls */}
                          <div className="flex flex-col items-center w-6 flex-shrink-0">
                            {isEnabled && (
                              <>
                                <button
                                  onClick={() => handleMoveUp(widget.id)}
                                  className="p-0.5 hover:bg-muted rounded transition-colors disabled:opacity-30"
                                  disabled={localSelection.indexOf(widget.id) === 0}
                                >
                                  <ChevronUp className="h-3 w-3 text-muted-foreground" />
                                </button>
                                <span className="text-[9px] font-medium text-muted-foreground">
                                  {position}
                                </span>
                                <button
                                  onClick={() => handleMoveDown(widget.id)}
                                  className="p-0.5 hover:bg-muted rounded transition-colors disabled:opacity-30"
                                  disabled={localSelection.indexOf(widget.id) === localSelection.length - 1}
                                >
                                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                                </button>
                              </>
                            )}
                          </div>
                          
                          <div className="w-7 h-7 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                            <widget.icon className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-medium text-foreground truncate">
                                {widget.name}
                              </span>
                              <Badge
                                variant="outline"
                                className={`text-[8px] px-1 h-3.5 ${getPriorityBadgeStyle(widget.priority)}`}
                              >
                                {priorityLabels[widget.priority]}
                              </Badge>
                              {getAccessBadge(widget.id)}
                            </div>
                            <p className="text-[10px] text-muted-foreground truncate">
                              {widget.description}
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={isEnabled}
                          onCheckedChange={() => handleToggle(widget.id)}
                          className="ml-2"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <DialogFooter className="flex items-center justify-between sm:justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-8 gap-1.5 text-xs"
          >
            <RotateCcw className="h-3 w-3" />
            Reset to defaults
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              className="h-8 text-xs"
            >
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} className="h-8 text-xs">
              Save Changes
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
