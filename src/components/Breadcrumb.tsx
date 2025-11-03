import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  path: string;
}

export const Breadcrumb = ({ path }: BreadcrumbProps) => {
  const segments = path.split("/").filter(Boolean);

  return (
    <div className="h-8 bg-sidebar border-b border-sidebar-border flex items-center px-3 text-xs text-sidebar-foreground">
      {segments.map((segment, idx) => (
        <div key={idx} className="flex items-center">
          {idx > 0 && <ChevronRight className="h-3 w-3 mx-1" />}
          <span className="hover:text-primary cursor-pointer">{segment}</span>
        </div>
      ))}
    </div>
  );
};
