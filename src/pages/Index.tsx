import { useState, useEffect } from "react";
import { FileTree, FileNode } from "@/components/FileTree";
import { EditorTabs, EditorTab } from "@/components/EditorTabs";
import { CodeEditor } from "@/components/CodeEditor";
import { Terminal } from "@/components/Terminal";
import { MenuBar } from "@/components/MenuBar";
import { CommandPalette } from "@/components/CommandPalette";
import { SearchPanel, SearchOptions } from "@/components/SearchPanel";
import { StatusBar } from "@/components/StatusBar";
import { SettingsPanel, EditorSettings } from "@/components/SettingsPanel";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PanelTabs } from "@/components/PanelTabs";
import { ProblemsPanel } from "@/components/ProblemsPanel";
import { OutputPanel } from "@/components/OutputPanel";
import { SplitEditor } from "@/components/SplitEditor";
import { toast } from "sonner";
import { ChevronUp, ChevronDown, Split, FolderOpen, Save, FileText, Search, Settings, Terminal as TerminalIcon, FolderPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

type PanelType = "terminal" | "problems" | "output" | "debug";

const Index = () => {
  const [files, setFiles] = useState<FileNode[]>([]);
  const [tabs, setTabs] = useState<EditorTab[]>([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [terminalHeight, setTerminalHeight] = useState(200);
  const [isPanelVisible, setIsPanelVisible] = useState(true);
  const [activePanel, setActivePanel] = useState<PanelType>("terminal");
  
  // New features state
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [searchPanelOpen, setSearchPanelOpen] = useState(false);
  const [settingsPanelOpen, setSettingsPanelOpen] = useState(false);
  const [splitView, setSplitView] = useState(false);
  const [leftSplitTab, setLeftSplitTab] = useState<string | null>(null);
  const [rightSplitTab, setRightSplitTab] = useState<string | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [recentFiles, setRecentFiles] = useState<string[]>([]);
  
  const [settings, setSettings] = useState<EditorSettings>({
    fontSize: 14,
    theme: "vs-dark",
    autoSave: false,
    tabSize: 2,
    wordWrap: true,
    minimap: true,
    lineNumbers: true,
  });

  // Auto-save functionality
  useEffect(() => {
    if (settings.autoSave && activeTab) {
      const interval = setInterval(() => {
        handleSaveFile();
      }, 5000); // Auto-save every 5 seconds

      return () => clearInterval(interval);
    }
  }, [settings.autoSave, activeTab, tabs]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command Palette: Ctrl+Shift+P or Cmd+Shift+P
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "P") {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
      // Save: Ctrl+S or Cmd+S
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        handleSaveFile();
      }
      // Find: Ctrl+F or Cmd+F
      if ((e.ctrlKey || e.metaKey) && e.key === "f") {
        e.preventDefault();
        setSearchPanelOpen(!searchPanelOpen);
      }
      // Settings: Ctrl+, or Cmd+,
      if ((e.ctrlKey || e.metaKey) && e.key === ",") {
        e.preventDefault();
        setSettingsPanelOpen(true);
      }
      // Toggle Split View: Ctrl+\ or Cmd+\
      if ((e.ctrlKey || e.metaKey) && e.key === "\\") {
        e.preventDefault();
        toggleSplitView();
      }
      // Toggle Panel: Ctrl+` or Cmd+`
      if ((e.ctrlKey || e.metaKey) && e.key === "`") {
        e.preventDefault();
        setIsPanelVisible(!isPanelVisible);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchPanelOpen, isPanelVisible, activeTab]);

  const getLanguageFromFileName = (fileName: string): string => {
    const ext = fileName.split(".").pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      js: "javascript",
      jsx: "javascript",
      ts: "typescript",
      tsx: "typescript",
      json: "json",
      html: "html",
      css: "css",
      scss: "scss",
      py: "python",
      java: "java",
      cpp: "cpp",
      c: "c",
      go: "go",
      rs: "rust",
      md: "markdown",
      xml: "xml",
      yaml: "yaml",
      yml: "yaml",
    };
    return languageMap[ext || ""] || "plaintext";
  };

  const readDirectory = async (
    dirHandle: FileSystemDirectoryHandle,
    path: string = ""
  ): Promise<FileNode[]> => {
    const nodes: FileNode[] = [];

    for await (const entry of (dirHandle as any).values()) {
      const nodePath = path ? `${path}/${entry.name}` : entry.name;

      if (entry.kind === "directory") {
        const children = await readDirectory(entry as FileSystemDirectoryHandle, nodePath);
        nodes.push({
          name: entry.name,
          path: nodePath,
          type: "directory",
          children,
          handle: entry,
        });
      } else {
        nodes.push({
          name: entry.name,
          path: nodePath,
          type: "file",
          handle: entry,
        });
      }
    }

    return nodes.sort((a, b) => {
      if (a.type === b.type) return a.name.localeCompare(b.name);
      return a.type === "directory" ? -1 : 1;
    });
  };

  const handleOpenFolder = async () => {
    try {
      if (!("showDirectoryPicker" in window)) {
        toast.error("File System Access API not supported in this browser. Try Chrome or Edge.");
        return;
      }

      const dirHandle = await (window as any).showDirectoryPicker();
      const fileTree = await readDirectory(dirHandle);
      setFiles(fileTree);
      toast.success(`Opened folder: ${dirHandle.name}`);
    } catch (error: any) {
      if (error.name !== "AbortError") {
        toast.error("Failed to open folder");
        console.error(error);
      }
    }
  };

  const handleFileSelect = async (node: FileNode) => {
    if (node.type !== "file" || !node.handle) return;

    // Add to recent files
    setRecentFiles((prev) => {
      const filtered = prev.filter((p) => p !== node.path);
      return [node.path, ...filtered].slice(0, 10);
    });

    // Check if already open
    const existingTab = tabs.find((t) => t.path === node.path);
    if (existingTab) {
      setActiveTab(node.path);
      if (splitView && !leftSplitTab) {
        setLeftSplitTab(node.path);
      }
      return;
    }

    try {
      const fileHandle = node.handle as FileSystemFileHandle;
      const file = await fileHandle.getFile();
      const content = await file.text();
      const language = getLanguageFromFileName(node.name);

      const newTab: EditorTab = {
        path: node.path,
        name: node.name,
        content,
        language,
      };

      setTabs([...tabs, newTab]);
      setActiveTab(node.path);
      
      if (splitView && !leftSplitTab) {
        setLeftSplitTab(node.path);
      }
    } catch (error) {
      toast.error(`Failed to read file: ${node.name}`);
      console.error(error);
    }
  };

  const handleTabClose = (path: string) => {
    const newTabs = tabs.filter((t) => t.path !== path);
    setTabs(newTabs);
    
    if (activeTab === path) {
      setActiveTab(newTabs.length > 0 ? newTabs[newTabs.length - 1].path : null);
    }
    
    if (leftSplitTab === path) {
      setLeftSplitTab(newTabs.length > 0 ? newTabs[0].path : null);
    }
    
    if (rightSplitTab === path) {
      setRightSplitTab(newTabs.length > 1 ? newTabs[1].path : null);
    }
  };

  const handleEditorChange = (value: string | undefined) => {
    if (!activeTab || value === undefined) return;

    setTabs(
      tabs.map((tab) =>
        tab.path === activeTab ? { ...tab, content: value } : tab
      )
    );
  };

  const handleLeftEditorChange = (value: string | undefined) => {
    if (!leftSplitTab || value === undefined) return;

    setTabs(
      tabs.map((tab) =>
        tab.path === leftSplitTab ? { ...tab, content: value } : tab
      )
    );
  };

  const handleRightEditorChange = (value: string | undefined) => {
    if (!rightSplitTab || value === undefined) return;

    setTabs(
      tabs.map((tab) =>
        tab.path === rightSplitTab ? { ...tab, content: value } : tab
      )
    );
  };

  const handleSaveFile = async () => {
    const tabToSave = splitView ? (leftSplitTab || activeTab) : activeTab;
    
    if (!tabToSave) {
      toast.error("No file selected");
      return;
    }

    const currentTab = tabs.find((t) => t.path === tabToSave);
    if (!currentTab) return;

    try {
      const findNode = (nodes: FileNode[], path: string): FileNode | null => {
        for (const node of nodes) {
          if (node.path === path) return node;
          if (node.children) {
            const found = findNode(node.children, path);
            if (found) return found;
          }
        }
        return null;
      };

      const node = findNode(files, currentTab.path);
      if (!node || !node.handle) {
        toast.error("File handle not found");
        return;
      }

      const fileHandle = node.handle as FileSystemFileHandle;
      const writable = await fileHandle.createWritable();
      await writable.write(currentTab.content);
      await writable.close();

      toast.success(`Saved: ${currentTab.name}`);
    } catch (error: any) {
      if (error.name === "NotAllowedError") {
        toast.error("Permission denied. You may need to re-open the folder.");
      } else {
        toast.error("Failed to save file");
      }
      console.error(error);
    }
  };

  const handleNewFile = () => {
    toast.info("Create a file in your folder first, then open it here");
  };

  const handleNewFolder = () => {
    toast.info("Create a folder in your directory first, then open it here");
  };

  const toggleSplitView = () => {
    if (!splitView) {
      // Entering split view
      if (tabs.length >= 2) {
        setLeftSplitTab(tabs[0].path);
        setRightSplitTab(tabs[1].path);
      } else if (tabs.length === 1) {
        setLeftSplitTab(tabs[0].path);
        setRightSplitTab(null);
      }
    }
    setSplitView(!splitView);
  };

  const handleSearch = (query: string, options: SearchOptions) => {
    toast.info(`Searching for: ${query}`);
    // Implement search logic here
  };

  const handleReplace = (query: string, replaceWith: string, replaceAll: boolean) => {
    toast.info(`Replace ${replaceAll ? "all" : "next"}: ${query} → ${replaceWith}`);
    // Implement replace logic here
  };

  const commands = [
    {
      label: "Open Folder",
      icon: FolderOpen,
      action: handleOpenFolder,
      shortcut: "",
    },
    {
      label: "Save File",
      icon: Save,
      action: handleSaveFile,
      shortcut: "Ctrl+S",
    },
    {
      label: "New File",
      icon: FileText,
      action: handleNewFile,
      shortcut: "",
    },
    {
      label: "New Folder",
      icon: FolderPlus,
      action: handleNewFolder,
      shortcut: "",
    },
    {
      label: "Toggle Split View",
      icon: Split,
      action: toggleSplitView,
      shortcut: "Ctrl+\\",
    },
    {
      label: "Find",
      icon: Search,
      action: () => setSearchPanelOpen(!searchPanelOpen),
      shortcut: "Ctrl+F",
    },
    {
      label: "Settings",
      icon: Settings,
      action: () => setSettingsPanelOpen(true),
      shortcut: "Ctrl+,",
    },
    {
      label: "Toggle Terminal",
      icon: TerminalIcon,
      action: () => setIsPanelVisible(!isPanelVisible),
      shortcut: "Ctrl+`",
    },
  ];

  const currentTab = tabs.find((t) => t.path === activeTab);
  const leftTab = splitView ? tabs.find((t) => t.path === leftSplitTab) : null;
  const rightTab = splitView ? tabs.find((t) => t.path === rightSplitTab) : null;

  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <MenuBar
        onOpenFolder={handleOpenFolder}
        onSaveFile={handleSaveFile}
        onNewFile={handleNewFile}
        onNewFolder={handleNewFolder}
      />

      {searchPanelOpen && (
        <SearchPanel
          onClose={() => setSearchPanelOpen(false)}
          onSearch={handleSearch}
          onReplace={handleReplace}
        />
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
          <div className="px-3 py-2 border-b border-sidebar-border flex items-center justify-between">
            <h2 className="text-xs font-semibold text-sidebar-foreground uppercase tracking-wider">
              Explorer
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={toggleSplitView}
              title="Toggle Split View (Ctrl+\)"
            >
              <Split className="h-3 w-3" />
            </Button>
          </div>
          <div className="flex-1 overflow-auto">
            {files.length === 0 ? (
              <div className="p-4 text-sm text-muted-foreground">
                No folder opened. Click "Open Folder" to get started.
              </div>
            ) : (
              <FileTree
                files={files}
                onFileSelect={handleFileSelect}
                selectedFile={activeTab || undefined}
              />
            )}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Tabs */}
          {tabs.length > 0 && (
            <EditorTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabSelect={(path) => {
                setActiveTab(path);
                if (splitView && !leftSplitTab) {
                  setLeftSplitTab(path);
                }
              }}
              onTabClose={handleTabClose}
            />
          )}

          {/* Editor */}
          <div
            className="flex-1 bg-editor-background"
            style={{ height: `calc(100% - ${isPanelVisible ? terminalHeight : 0}px)` }}
          >
            {splitView ? (
              <SplitEditor
                leftFile={leftTab}
                rightFile={rightTab}
                onLeftChange={handleLeftEditorChange}
                onRightChange={handleRightEditorChange}
              />
            ) : (
              <>
                {currentTab && <Breadcrumb path={currentTab.path} />}
                {currentTab ? (
                  <div className="h-[calc(100%-32px)]">
                    <CodeEditor
                      value={currentTab.content}
                      language={currentTab.language}
                      onChange={handleEditorChange}
                      onCursorChange={(line, column) => setCursorPosition({ line, column })}
                      settings={settings}
                    />
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <p className="text-lg mb-2">No file opened</p>
                      <p className="text-sm">Open a folder and select a file to start editing</p>
                      <p className="text-xs mt-4 text-muted-foreground">
                        Press <kbd className="px-2 py-1 bg-muted rounded">Ctrl+Shift+P</kbd> for commands
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bottom Panel */}
          {isPanelVisible && (
            <div
              className="border-t border-border bg-terminal-background"
              style={{ height: `${terminalHeight}px` }}
            >
              <PanelTabs activePanel={activePanel} onPanelChange={setActivePanel} />
              
              <div className="h-[calc(100%-32px)]">
                {activePanel === "terminal" && <Terminal />}
                {activePanel === "problems" && <ProblemsPanel />}
                {activePanel === "output" && <OutputPanel />}
                {activePanel === "debug" && (
                  <div className="h-full flex items-center justify-center text-muted-foreground">
                    Debug Console (Coming Soon)
                  </div>
                )}
              </div>

              <div className="absolute bottom-0 right-0 flex gap-1 p-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={() => setTerminalHeight(Math.min(terminalHeight + 50, 500))}
                >
                  <ChevronUp className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={() => setTerminalHeight(Math.max(terminalHeight - 50, 100))}
                >
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <StatusBar
        currentFile={currentTab?.name}
        language={currentTab?.language}
        lineNumber={cursorPosition.line}
        column={cursorPosition.column}
      />

      {/* Command Palette */}
      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
        commands={commands}
      />

      {/* Settings Panel */}
      {settingsPanelOpen && (
        <SettingsPanel
          onClose={() => setSettingsPanelOpen(false)}
          settings={settings}
          onSettingsChange={setSettings}
        />
      )}
    </div>
  );
};

export default Index;
