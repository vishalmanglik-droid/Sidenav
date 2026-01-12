import { useMemo, useState } from "react";
import { routeFromPath, LABELS } from "@/data/navigationData";
import { ChevronRight, Route, Shield, Lightbulb, Copy, Check } from "lucide-react";
import Campaigns from "@/pages/Campaigns";
import { HomeDashboard } from "@/components/HomeDashboard";

interface MainContentProps {
  selectedPath: string[];
}

export const MainContent = ({ selectedPath }: MainContentProps) => {
  // Check page context
  const isHomePage = selectedPath.length === 1 && selectedPath[0] === "Home";
  const isCampaignsPage = selectedPath.length >= 2 && 
    selectedPath[0] === "Broadcast" && 
    selectedPath[1] === "Campaigns";
  const [copied, setCopied] = useState(false);
  
  const route = useMemo(() => routeFromPath(selectedPath), [selectedPath]);
  
  const label = useMemo(() => {
    for (const segment of selectedPath) {
      if (LABELS[segment]) return LABELS[segment];
    }
    return null;
  }, [selectedPath]);

  const depth = selectedPath.length;
  const hasConsecutiveDuplicates = useMemo(() => {
    for (let i = 1; i < selectedPath.length; i++) {
      if (selectedPath[i] === selectedPath[i - 1]) return true;
    }
    return false;
  }, [selectedPath]);

  const hasSpellingInconsistency = useMemo(() => {
    const pathString = selectedPath.join(" ");
    return /analyse/i.test(pathString) && /analyze/i.test(pathString);
  }, [selectedPath]);

  const handleCopyRoute = () => {
    navigator.clipboard.writeText(route);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDepthStatus = () => {
    if (depth <= 2) return { label: "Optimal", color: "text-emerald-600", bg: "bg-emerald-50" };
    if (depth === 3) return { label: "Acceptable", color: "text-amber-600", bg: "bg-amber-50" };
    return { label: "Too Deep", color: "text-red-600", bg: "bg-red-50" };
  };

  const depthStatus = getDepthStatus();

  // Render Home dashboard
  if (isHomePage) {
    return (
      <main className="flex-1 min-h-screen bg-[#F7F8F8] p-8">
        <HomeDashboard />
      </main>
    );
  }

  // Render Campaigns page if selected
  if (isCampaignsPage) {
    return <Campaigns />;
  }

  return (
    <main className="flex-1 min-h-screen bg-[#F7F8F8]">
      {/* Premium Header */}
      <header className="bg-background border-b border-border px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5">
            {selectedPath.length > 0 ? (
              selectedPath.map((segment, idx) => (
                <span key={idx} className="flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />}
                  <span 
                    className={`text-sm transition-colors ${
                      idx === selectedPath.length - 1 
                        ? "font-semibold text-foreground" 
                        : "text-muted-foreground hover:text-foreground cursor-pointer"
                    }`}
                  >
                    {segment}
                  </span>
                </span>
              ))
            ) : (
              <span className="text-sm text-muted-foreground">Select a navigation item</span>
            )}
          </nav>
          
          {/* Context Badge */}
          {label && (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
              label === "Product" 
                ? "bg-primary/10 text-primary" 
                : "bg-muted text-muted-foreground"
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                label === "Product" ? "bg-primary" : "bg-muted-foreground"
              }`} />
              {label}
            </span>
          )}
        </div>
      </header>

      {/* Content Area */}
      <div className="p-8">
        {/* Route Preview Card */}
        <div className="bg-background rounded-2xl border border-border shadow-sm mb-6 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Route className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground">Route Preview</h2>
                <p className="text-xs text-muted-foreground">Generated URL path</p>
              </div>
            </div>
            <button 
              onClick={handleCopyRoute}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <div className="px-6 py-5">
            <code className="block text-sm font-mono text-foreground bg-muted/50 px-4 py-3 rounded-lg border border-border/50">
              {route || "/"}
            </code>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Depth:</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${depthStatus.bg} ${depthStatus.color}`}>
                  {depth} — {depthStatus.label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Leaf:</span>
                <span className="text-xs font-medium text-foreground">
                  {selectedPath[selectedPath.length - 1] || "—"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Design Validation Card */}
          <div className="bg-background rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-border bg-muted/30">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Shield className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground">Design Validation</h2>
                <p className="text-xs text-muted-foreground">Structural health checks</p>
              </div>
            </div>
            <div className="px-6 py-5 space-y-4">
              {/* Check Items */}
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  depth <= 3 ? "bg-emerald-100" : "bg-amber-100"
                }`}>
                  <span className={`text-xs font-bold ${depth <= 3 ? "text-emerald-600" : "text-amber-600"}`}>
                    {depth <= 3 ? "✓" : "!"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Navigation Depth</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {depth <= 2 && "Optimal depth for quick access patterns."}
                    {depth === 3 && "Acceptable for specialized workflows."}
                    {depth >= 4 && "Consider flattening for frequent-use items."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  !hasConsecutiveDuplicates ? "bg-emerald-100" : "bg-red-100"
                }`}>
                  <span className={`text-xs font-bold ${!hasConsecutiveDuplicates ? "text-emerald-600" : "text-red-600"}`}>
                    {!hasConsecutiveDuplicates ? "✓" : "✕"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Label Uniqueness</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {hasConsecutiveDuplicates 
                      ? "Consecutive duplicate labels detected in hierarchy." 
                      : "No duplicate labels in the current path."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  !hasSpellingInconsistency ? "bg-emerald-100" : "bg-amber-100"
                }`}>
                  <span className={`text-xs font-bold ${!hasSpellingInconsistency ? "text-emerald-600" : "text-amber-600"}`}>
                    {!hasSpellingInconsistency ? "✓" : "!"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Spelling Consistency</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {hasSpellingInconsistency 
                      ? "Mixed 'Analyse' vs 'Analyze' spelling detected." 
                      : "Consistent terminology throughout the path."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Guidance Card */}
          <div className="bg-background rounded-2xl border border-border shadow-sm overflow-hidden">
            <div className="flex items-center gap-2.5 px-6 py-4 border-b border-border bg-muted/30">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Lightbulb className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground">Usage Guidance</h2>
                <p className="text-xs text-muted-foreground">Tips for this prototype</p>
              </div>
            </div>
            <div className="px-6 py-5">
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Test naming consistency across related navigation items.
                  </p>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Validate that high-frequency items are within 2 clicks.
                  </p>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Ensure Global items are discoverable without overwhelming Product nav.
                  </p>
                </li>
              </ul>
              
              <div className="mt-5 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <kbd className="px-2 py-1 rounded bg-muted border border-border font-mono text-[10px]">/</kbd>
                  <span>Focus search</span>
                  <span className="mx-2 text-border">•</span>
                  <kbd className="px-2 py-1 rounded bg-muted border border-border font-mono text-[10px]">↑↓</kbd>
                  <span>Navigate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
