import { AlertCircle, AlertTriangle, Info } from "lucide-react";

interface Problem {
  severity: "error" | "warning" | "info";
  message: string;
  file: string;
  line: number;
  column: number;
}

interface ProblemsPanelProps {
  problems?: Problem[];
}

export const ProblemsPanel = ({ problems = [] }: ProblemsPanelProps) => {
  const getIcon = (severity: Problem["severity"]) => {
    switch (severity) {
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="h-full overflow-auto text-sm">
      {problems.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          No problems detected
        </div>
      ) : (
        <div className="divide-y divide-border">
          {problems.map((problem, idx) => (
            <div key={idx} className="flex items-start gap-2 p-2 hover:bg-sidebar-accent cursor-pointer">
              {getIcon(problem.severity)}
              <div className="flex-1">
                <div className="text-foreground">{problem.message}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {problem.file} [{problem.line}, {problem.column}]
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
