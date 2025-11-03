import Editor, { OnMount } from "@monaco-editor/react";
import { useRef } from "react";

interface CodeEditorProps {
  value: string;
  language?: string;
  onChange?: (value: string | undefined) => void;
  onCursorChange?: (line: number, column: number) => void;
  settings?: {
    fontSize: number;
    theme: "vs-dark" | "vs-light" | "hc-black";
    tabSize: number;
    wordWrap: boolean;
    minimap: boolean;
    lineNumbers: boolean;
  };
}

export const CodeEditor = ({ 
  value, 
  language = "javascript", 
  onChange,
  onCursorChange,
  settings = {
    fontSize: 14,
    theme: "vs-dark",
    tabSize: 2,
    wordWrap: true,
    minimap: true,
    lineNumbers: true,
  }
}: CodeEditorProps) => {
  const editorRef = useRef<any>(null);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Track cursor position
    editor.onDidChangeCursorPosition((e) => {
      if (onCursorChange) {
        onCursorChange(e.position.lineNumber, e.position.column);
      }
    });
  };

  return (
    <Editor
      height="100%"
      defaultLanguage={language}
      language={language}
      value={value}
      theme={settings.theme}
      onChange={onChange}
      onMount={handleEditorDidMount}
      options={{
        minimap: { enabled: settings.minimap },
        fontSize: settings.fontSize,
        lineNumbers: settings.lineNumbers ? "on" : "off",
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: settings.tabSize,
        wordWrap: settings.wordWrap ? "on" : "off",
        formatOnPaste: true,
        formatOnType: true,
        contextmenu: true,
        quickSuggestions: true,
        suggestOnTriggerCharacters: true,
        acceptSuggestionOnCommitCharacter: true,
        snippetSuggestions: "inline",
        folding: true,
        foldingStrategy: "indentation",
        showFoldingControls: "always",
        matchBrackets: "always",
        autoClosingBrackets: "always",
        autoClosingQuotes: "always",
        renderWhitespace: "selection",
        cursorBlinking: "smooth",
      }}
    />
  );
};
