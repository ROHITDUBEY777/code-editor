interface OutputPanelProps {
  output?: string[];
}

export const OutputPanel = ({ output = [] }: OutputPanelProps) => {
  return (
    <div className="h-full overflow-auto bg-terminal-background text-terminal-foreground p-2 font-mono text-xs">
      {output.length === 0 ? (
        <div className="text-muted-foreground">No output</div>
      ) : (
        output.map((line, idx) => (
          <div key={idx} className="py-0.5">
            {line}
          </div>
        ))
      )}
    </div>
  );
};
