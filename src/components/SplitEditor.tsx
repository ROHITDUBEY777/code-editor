import { CodeEditor } from "./CodeEditor";
import { Breadcrumb } from "./Breadcrumb";

interface SplitEditorProps {
  leftFile?: {
    path: string;
    name: string;
    content: string;
    language?: string;
  };
  rightFile?: {
    path: string;
    name: string;
    content: string;
    language?: string;
  };
  onLeftChange?: (value: string | undefined) => void;
  onRightChange?: (value: string | undefined) => void;
}

export const SplitEditor = ({
  leftFile,
  rightFile,
  onLeftChange,
  onRightChange,
}: SplitEditorProps) => {
  return (
    <div className="flex h-full">
      {/* Left Editor */}
      <div className="flex-1 flex flex-col border-r border-border">
        {leftFile && <Breadcrumb path={leftFile.path} />}
        <div className="flex-1">
          {leftFile ? (
            <CodeEditor
              value={leftFile.content}
              language={leftFile.language}
              onChange={onLeftChange}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No file opened
            </div>
          )}
        </div>
      </div>

      {/* Right Editor */}
      <div className="flex-1 flex flex-col">
        {rightFile && <Breadcrumb path={rightFile.path} />}
        <div className="flex-1">
          {rightFile ? (
            <CodeEditor
              value={rightFile.content}
              language={rightFile.language}
              onChange={onRightChange}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No file opened
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
