import { Terminal as TerminalIcon, AlertCircle, FileOutput, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type PanelType = "terminal" | "problems" | "output" | "debug";

interface PanelTabsProps {
  activePanel: PanelType;
  onPanelChange: (panel: PanelType) => void;
}

export const PanelTabs = ({ activePanel, onPanelChange }: PanelTabsProps) => {
  const panels = [
    { id: "terminal" as PanelType, label: "Terminal", icon: TerminalIcon },
    { id: "problems" as PanelType, label: "Problems", icon: AlertCircle },
    { id: "output" as PanelType, label: "Output", icon: FileOutput },
    { id: "debug" as PanelType, label: "Debug Console", icon: Clock },
  ];

  return (
    <div className="flex items-center gap-1 px-2 py-1 bg-sidebar border-b border-sidebar-border">
      {panels.map((panel) => (
        <button
          key={panel.id}
          className={cn(
            "flex items-center gap-1 px-3 py-1 text-xs rounded transition-colors",
            activePanel === panel.id
              ? "bg-sidebar-accent text-sidebar-foreground"
              : "text-muted-foreground hover:text-sidebar-foreground"
          )}
          onClick={() => onPanelChange(panel.id)}
        >
          <panel.icon className="h-3 w-3" />
          {panel.label}
        </button>
      ))}
    </div>
  );
};
