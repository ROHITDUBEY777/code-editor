import { FileText } from "lucide-react";

interface StatusBarProps {
  currentFile?: string;
  language?: string;
  lineNumber?: number;
  column?: number;
  encoding?: string;
  lineEnding?: string;
}

export const StatusBar = ({
  currentFile,
  language = "plaintext",
  lineNumber = 1,
  column = 1,
  encoding = "UTF-8",
  lineEnding = "LF",
}: StatusBarProps) => {
  return (
    <div className="h-6 bg-primary text-primary-foreground flex items-center justify-between px-2 text-xs border-t border-border">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <FileText className="h-3 w-3" />
          <span className="font-medium">{currentFile || "No file open"}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="hover:bg-primary-foreground/10 px-2 py-0.5 rounded cursor-pointer">
          Ln {lineNumber}, Col {column}
        </span>
        <span className="hover:bg-primary-foreground/10 px-2 py-0.5 rounded cursor-pointer">
          {language}
        </span>
        <span className="hover:bg-primary-foreground/10 px-2 py-0.5 rounded cursor-pointer">
          {encoding}
        </span>
        <span className="hover:bg-primary-foreground/10 px-2 py-0.5 rounded cursor-pointer">
          {lineEnding}
        </span>
      </div>
    </div>
  );
};
