import { FolderOpen, Save, FileText, FolderPlus } from "lucide-react";
import { Button } from "./ui/button";

interface MenuBarProps {
  onOpenFolder: () => void;
  onSaveFile: () => void;
  onNewFile: () => void;
  onNewFolder: () => void;
}

export const MenuBar = ({ onOpenFolder, onSaveFile, onNewFile, onNewFolder }: MenuBarProps) => {
  return (
    <div className="h-10 bg-sidebar border-b border-sidebar-border flex items-center px-2 gap-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={onOpenFolder}
        className="text-sidebar-foreground hover:bg-sidebar-accent h-8"
      >
        <FolderOpen className="h-4 w-4 mr-2" />
        Open Folder
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onNewFile}
        className="text-sidebar-foreground hover:bg-sidebar-accent h-8"
      >
        <FileText className="h-4 w-4 mr-2" />
        New File
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onNewFolder}
        className="text-sidebar-foreground hover:bg-sidebar-accent h-8"
      >
        <FolderPlus className="h-4 w-4 mr-2" />
        New Folder
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onSaveFile}
        className="text-sidebar-foreground hover:bg-sidebar-accent h-8"
      >
        <Save className="h-4 w-4 mr-2" />
        Save
      </Button>
    </div>
  );
};
