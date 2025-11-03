import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";

interface SettingsPanelProps {
  onClose: () => void;
  settings: EditorSettings;
  onSettingsChange: (settings: EditorSettings) => void;
}

export interface EditorSettings {
  fontSize: number;
  theme: "vs-dark" | "vs-light" | "hc-black";
  autoSave: boolean;
  tabSize: number;
  wordWrap: boolean;
  minimap: boolean;
  lineNumbers: boolean;
}

export const SettingsPanel = ({ onClose, settings, onSettingsChange }: SettingsPanelProps) => {
  const updateSetting = <K extends keyof EditorSettings>(
    key: K,
    value: EditorSettings[K]
  ) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[80vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold">Editor Settings</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="theme">Theme</Label>
            <Select
              value={settings.theme}
              onValueChange={(value: any) => updateSetting("theme", value)}
            >
              <SelectTrigger id="theme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vs-dark">Dark (Default)</SelectItem>
                <SelectItem value="vs-light">Light</SelectItem>
                <SelectItem value="hc-black">High Contrast</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fontSize">Font Size: {settings.fontSize}px</Label>
            <Slider
              id="fontSize"
              min={10}
              max={24}
              step={1}
              value={[settings.fontSize]}
              onValueChange={(value) => updateSetting("fontSize", value[0])}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tabSize">Tab Size: {settings.tabSize}</Label>
            <Slider
              id="tabSize"
              min={2}
              max={8}
              step={1}
              value={[settings.tabSize]}
              onValueChange={(value) => updateSetting("tabSize", value[0])}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="autoSave">Auto Save</Label>
            <Switch
              id="autoSave"
              checked={settings.autoSave}
              onCheckedChange={(checked) => updateSetting("autoSave", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="wordWrap">Word Wrap</Label>
            <Switch
              id="wordWrap"
              checked={settings.wordWrap}
              onCheckedChange={(checked) => updateSetting("wordWrap", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="minimap">Minimap</Label>
            <Switch
              id="minimap"
              checked={settings.minimap}
              onCheckedChange={(checked) => updateSetting("minimap", checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="lineNumbers">Line Numbers</Label>
            <Switch
              id="lineNumbers"
              checked={settings.lineNumbers}
              onCheckedChange={(checked) => updateSetting("lineNumbers", checked)}
            />
          </div>
        </div>

        <div className="p-4 border-t border-border flex justify-end">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
};
