import { useState, useCallback } from "react";
import { 
  ChevronRight, 
  ChevronLeft,
  User,
} from "lucide-react";
import { 
  NavNode, 
  LABELS, 
  PRODUCT_NAV, 
  GLOBAL_NAV, 
  USER_NAV,
} from "@/data/navigationData";
import HeloLogo from "./HeloLogo";

interface NavTreeItemProps {
  node: NavNode;
  path: string[];
  selectedPath: string[];
  onSelect: (path: string[]) => void;
  expandedPaths: Set<string>;
  onToggleExpand: (pathKey: string) => void;
  collapsed: boolean;
  depth?: number;
}

const NavTreeItem = ({
  node,
  path,
  selectedPath,
  onSelect,
  expandedPaths,
  onToggleExpand,
  collapsed,
  depth = 0,
}: NavTreeItemProps) => {
  const currentPath = [...path, node.name];
  const pathKey = currentPath.join("/");
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedPaths.has(pathKey);
  const isSelected = JSON.stringify(selectedPath) === JSON.stringify(currentPath);
  const label = depth === 0 ? LABELS[node.name] : undefined;
  const Icon = node.icon;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      onToggleExpand(pathKey);
    }
    onSelect(currentPath);
  };

  // Collapsed mode - only show top-level icons
  if (collapsed && depth === 0) {
    return (
      <div
        className={`nav-item-collapsed ${isSelected ? "active" : ""}`}
        onClick={handleClick}
        title={node.name}
      >
        {Icon && <Icon className="w-5 h-5" />}
      </div>
    );
  }

  if (collapsed) return null;

  return (
    <div className="animate-fade-in">
      <div
        className={`nav-item ${isSelected ? "active" : ""} ${depth === 0 ? "nav-item-top" : ""}`}
        onClick={handleClick}
      >
        {/* Icon or chevron */}
        {depth === 0 && Icon ? (
          <Icon className="w-[18px] h-[18px] text-muted-foreground flex-shrink-0" />
        ) : (
          <div
            className={`w-[18px] h-[18px] flex items-center justify-center text-muted-foreground flex-shrink-0 transition-transform duration-200 ${
              hasChildren && isExpanded ? "rotate-90" : ""
            }`}
          >
            {hasChildren ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
            )}
          </div>
        )}
        
        <span className="text-sm text-foreground flex-1 truncate">{node.name}</span>
        
        {/* Show chevron for top-level items with children */}
        {depth === 0 && hasChildren && (
          <ChevronRight 
            className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
              isExpanded ? "rotate-90" : ""
            }`} 
          />
        )}
        
        {/* Label badge */}
        {label && (
          <span
            className={`label-badge ${
              label === "Product" ? "label-badge-product" : "label-badge-global"
            }`}
          >
            {label}
          </span>
        )}
      </div>
      
      {hasChildren && isExpanded && (
        <div className={depth === 0 ? "tree-children-root" : "tree-children"}>
          {node.children.map((child, idx) => (
            <NavTreeItem
              key={`${child.name}-${idx}`}
              node={child}
              path={currentPath}
              selectedPath={selectedPath}
              onSelect={onSelect}
              expandedPaths={expandedPaths}
              onToggleExpand={onToggleExpand}
              collapsed={collapsed}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface NavZoneProps {
  title: string;
  nodes: NavNode[];
  selectedPath: string[];
  onSelect: (path: string[]) => void;
  expandedPaths: Set<string>;
  onToggleExpand: (pathKey: string) => void;
  collapsed: boolean;
}

const NavZone = ({
  title,
  nodes,
  selectedPath,
  onSelect,
  expandedPaths,
  onToggleExpand,
  collapsed,
}: NavZoneProps) => {
  return (
    <div className="nav-zone">
      {!collapsed && title && (
        <div className="zone-header">
          <span>{title}</span>
        </div>
      )}
      <div className="zone-content">
        {nodes.map((node, idx) => (
          <NavTreeItem
            key={`${node.name}-${idx}`}
            node={node}
            path={[]}
            selectedPath={selectedPath}
            onSelect={onSelect}
            expandedPaths={expandedPaths}
            onToggleExpand={onToggleExpand}
            collapsed={collapsed}
          />
        ))}
      </div>
    </div>
  );
};

interface SidebarNavigationProps {
  onPathChange: (path: string[]) => void;
}

export const SidebarNavigation = ({ onPathChange }: SidebarNavigationProps) => {
  const [selectedPath, setSelectedPath] = useState<string[]>(["Home"]);
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(new Set());
  const [collapsed, setCollapsed] = useState(false);

  const handleSelect = useCallback(
    (path: string[]) => {
      setSelectedPath(path);
      onPathChange(path);
    },
    [onPathChange]
  );

  const handleToggleExpand = useCallback((pathKey: string) => {
    setExpandedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(pathKey)) {
        next.delete(pathKey);
      } else {
        next.add(pathKey);
      }
      return next;
    });
  }, []);

  return (
    <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
      {/* Brand header */}
      <div className="sidebar-header">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <HeloLogo className={`h-7 w-auto flex-shrink-0 ${collapsed ? "mx-auto" : ""}`} />
          {!collapsed && (
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-semibold text-foreground text-sm truncate">helo.ai</span>
              <span className="text-xs text-muted-foreground truncate">Ecosystem</span>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="collapse-toggle"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>


      {/* Navigation zones */}
      <div className="sidebar-content">
        <NavZone
          title="Products"
          nodes={PRODUCT_NAV}
          selectedPath={selectedPath}
          onSelect={handleSelect}
          expandedPaths={expandedPaths}
          onToggleExpand={handleToggleExpand}
          collapsed={collapsed}
        />
        
        <NavZone
          title="Global"
          nodes={GLOBAL_NAV}
          selectedPath={selectedPath}
          onSelect={handleSelect}
          expandedPaths={expandedPaths}
          onToggleExpand={handleToggleExpand}
          collapsed={collapsed}
        />
      </div>

      {/* User footer */}
      <div className="sidebar-footer">
        {!collapsed && <div className="footer-divider" />}
        
        <NavZone
          title=""
          nodes={USER_NAV}
          selectedPath={selectedPath}
          onSelect={handleSelect}
          expandedPaths={expandedPaths}
          onToggleExpand={handleToggleExpand}
          collapsed={collapsed}
        />

        {!collapsed && (
          <div className="user-profile">
            <div className="user-avatar">
              <User className="w-4 h-4" />
            </div>
            <div className="user-info">
              <span className="user-name">John Doe</span>
              <span className="user-email">john@company.com</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default SidebarNavigation;
