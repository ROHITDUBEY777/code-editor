import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { X, ChevronDown, ChevronRight, Replace, ReplaceAll } from "lucide-react";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";

interface SearchPanelProps {
  onClose: () => void;
  onSearch: (query: string, options: SearchOptions) => void;
  onReplace?: (query: string, replaceWith: string, replaceAll: boolean) => void;
}

export interface SearchOptions {
  caseSensitive: boolean;
  wholeWord: boolean;
  useRegex: boolean;
}

export const SearchPanel = ({ onClose, onSearch, onReplace }: SearchPanelProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [replaceQuery, setReplaceQuery] = useState("");
  const [showReplace, setShowReplace] = useState(false);
  const [options, setOptions] = useState<SearchOptions>({
    caseSensitive: false,
    wholeWord: false,
    useRegex: false,
  });

  const handleSearch = () => {
    if (searchQuery) {
      onSearch(searchQuery, options);
    }
  };

  const handleReplace = (replaceAll: boolean) => {
    if (onReplace && searchQuery) {
      onReplace(searchQuery, replaceQuery, replaceAll);
    }
  };

  return (
    <div className="bg-sidebar border-b border-sidebar-border p-3 space-y-2">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0"
            onClick={() => setShowReplace(!showReplace)}
          >
            {showReplace ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          </Button>
          <span className="text-sm font-semibold text-sidebar-foreground">SEARCH</span>
        </div>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={onClose}>
          <X className="h-3 w-3" />
        </Button>
      </div>

      <div className="space-y-2">
        <Input
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          className="h-8"
        />

        {showReplace && (
          <div className="space-y-2">
            <Input
              placeholder="Replace"
              value={replaceQuery}
              onChange={(e) => setReplaceQuery(e.target.value)}
              className="h-8"
            />
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-7 flex-1"
                onClick={() => handleReplace(false)}
              >
                <Replace className="h-3 w-3 mr-1" />
                Replace
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 flex-1"
                onClick={() => handleReplace(true)}
              >
                <ReplaceAll className="h-3 w-3 mr-1" />
                Replace All
              </Button>
            </div>
          </div>
        )}

        <div className="flex gap-3 text-xs">
          <div className="flex items-center gap-1">
            <Checkbox
              id="case"
              checked={options.caseSensitive}
              onCheckedChange={(checked) =>
                setOptions({ ...options, caseSensitive: !!checked })
              }
            />
            <Label htmlFor="case" className="cursor-pointer">
              Match Case
            </Label>
          </div>
          <div className="flex items-center gap-1">
            <Checkbox
              id="word"
              checked={options.wholeWord}
              onCheckedChange={(checked) =>
                setOptions({ ...options, wholeWord: !!checked })
              }
            />
            <Label htmlFor="word" className="cursor-pointer">
              Whole Word
            </Label>
          </div>
          <div className="flex items-center gap-1">
            <Checkbox
              id="regex"
              checked={options.useRegex}
              onCheckedChange={(checked) =>
                setOptions({ ...options, useRegex: !!checked })
              }
            />
            <Label htmlFor="regex" className="cursor-pointer">
              Regex
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
};
