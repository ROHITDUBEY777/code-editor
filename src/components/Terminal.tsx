import { useEffect, useRef } from "react";
import { Terminal as XTerm } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";

export const Terminal = () => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);

  useEffect(() => {
    if (!terminalRef.current) return;

    const term = new XTerm({
      cursorBlink: true,
      fontSize: 14,
      fontFamily: "JetBrains Mono, Consolas, Monaco, monospace",
      theme: {
        background: "hsl(217, 19%, 9%)",
        foreground: "hsl(210, 40%, 98%)",
        cursor: "hsl(199, 89%, 48%)",
        selectionBackground: "hsl(199, 89%, 48%, 0.3)",
      },
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);

    term.open(terminalRef.current);
    fitAddon.fit();

    xtermRef.current = term;
    fitAddonRef.current = fitAddon;

    // Welcome message
    term.writeln("Welcome to Code Editor Terminal");
    term.writeln("Note: This is a simulated terminal. Full command execution requires a backend service.");
    term.writeln("");
    term.write("$ ");

    let currentLine = "";

    term.onData((data) => {
      if (data === "\r") {
        // Enter key
        term.write("\r\n");
        if (currentLine.trim()) {
          handleCommand(currentLine.trim(), term);
        }
        currentLine = "";
        term.write("$ ");
      } else if (data === "\u007F") {
        // Backspace
        if (currentLine.length > 0) {
          currentLine = currentLine.slice(0, -1);
          term.write("\b \b");
        }
      } else if (data === "\u0003") {
        // Ctrl+C
        term.write("^C\r\n$ ");
        currentLine = "";
      } else {
        currentLine += data;
        term.write(data);
      }
    });

    const handleResize = () => {
      fitAddon.fit();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      term.dispose();
    };
  }, []);

  const handleCommand = (command: string, term: XTerm) => {
    const args = command.split(" ");
    const cmd = args[0];

    switch (cmd) {
      case "clear":
        term.clear();
        break;
      case "help":
        term.writeln("Available commands:");
        term.writeln("  help    - Show this help message");
        term.writeln("  clear   - Clear the terminal");
        term.writeln("  echo    - Echo text");
        term.writeln("  ls      - List files (simulated)");
        term.writeln("");
        break;
      case "echo":
        term.writeln(args.slice(1).join(" "));
        break;
      case "ls":
        term.writeln("file1.js    file2.ts    README.md");
        break;
      default:
        term.writeln(`Command not found: ${cmd}`);
        term.writeln("Type 'help' for available commands");
        break;
    }
  };

  return <div ref={terminalRef} className="h-full w-full" />;
};
