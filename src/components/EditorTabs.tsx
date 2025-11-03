import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorTab {
  path: string;
  name: string;
  content: string;
  language?: string;
}

interface EditorTabsProps {
  tabs: EditorTab[];
  activeTab: string | null;
  onTabSelect: (path: string) => void;
  onTabClose: (path: string) => void;
}

export const EditorTabs = ({ tabs, activeTab, onTabSelect, onTabClose }: EditorTabsProps) => {
  return (
    <div className="flex items-center gap-0.5 bg-background border-b border-border overflow-x-auto">
      {tabs.map((tab) => (
        <div
          key={tab.path}
          className={cn(
            "flex items-center gap-2 px-3 py-2 text-sm cursor-pointer border-r border-border group min-w-[120px] max-w-[200px]",
            activeTab === tab.path
              ? "bg-tab-active text-foreground"
              : "bg-tab-inactive text-muted-foreground hover:bg-tab-active/50"
          )}
          onClick={() => onTabSelect(tab.path)}
        >
          <span className="truncate flex-1">{tab.name}</span>
          <button
            className="opacity-0 group-hover:opacity-100 hover:bg-destructive/20 rounded p-0.5 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab.path);
            }}
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ))}
    </div>
  );
};
