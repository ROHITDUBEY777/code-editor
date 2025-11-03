import { useState, useEffect, useCallback } from "react";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { Search, Save, FolderOpen, FileText, Settings, Code2, Terminal as TerminalIcon, SplitSquareHorizontal } from "lucide-react";

interface CommandItem {
  label: string;
  icon: any;
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  commands: CommandItem[];
}

export const CommandPalette = ({ open, onOpenChange, commands }: CommandPaletteProps) => {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Commands">
          {commands.map((cmd, idx) => (
            <CommandItem
              key={idx}
              onSelect={() => {
                cmd.action();
                onOpenChange(false);
              }}
            >
              <cmd.icon className="mr-2 h-4 w-4" />
              <span className="flex-1">{cmd.label}</span>
              {cmd.shortcut && (
                <span className="text-xs text-muted-foreground">{cmd.shortcut}</span>
              )}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};
