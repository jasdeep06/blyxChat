import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SquarePen, Brain, Send, StopCircle, Zap, Cpu, Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Workspace } from "@/features/ChatPlayground/lib/useChatHook";
import { Domain } from "@/features/ChatPlayground/lib/useChatHook";
import React from "react";

// Updated InputFormProps
interface InputFormProps {
  onSubmit: (inputValue: string) => void;
  onCancel: () => void;
  isLoading: boolean;
  hasHistory: boolean;
  workspaces: Workspace[];
  domains: Domain[];
  selectedWorkspace: string | null;
  selectedDomains: string | null;
  loading: boolean;
  handleWorkspaceSelect: (workspaceId: string) => void;
  handleDomainSelect: (domainId: string) => void;
  presetValue?: string;
}

export const InputForm: React.FC<InputFormProps> = ({
  onSubmit,
  onCancel,
  isLoading,
  hasHistory,
  workspaces,
  domains,
  selectedWorkspace,
  selectedDomains,
  loading,
  handleWorkspaceSelect,
  handleDomainSelect,
  presetValue,
}) => {
  const [internalInputValue, setInternalInputValue] = useState("");

  // Update internal input when a preset value is provided
  useEffect(() => {
    if (typeof presetValue === "string") {
      setInternalInputValue(presetValue);
    }
  }, [presetValue]);

  const handleInternalSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!internalInputValue.trim()) return;
    onSubmit(internalInputValue);
    setInternalInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Submit with Ctrl+Enter (Windows/Linux) or Cmd+Enter (Mac)
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleInternalSubmit();
    }
  };

  const isSubmitDisabled = !internalInputValue.trim() || isLoading;

  return (
    <React.Fragment>
      <form
        onSubmit={handleInternalSubmit}
        className={`flex flex-col gap-2 p-3 pb-1`}
      >
        <div
          className={`flex flex-row items-center justify-between text-gray-900 rounded-3xl ${hasHistory ? "rounded-br-sm" : ""
            } break-words min-h-7 bg-gray-100 border border-gray-200 px-4 pt-3 `}
        >
          <Textarea
            value={internalInputValue}
            onChange={(e) => setInternalInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Which countries has the highest migrant population?"
            className={`w-full text-gray-900 placeholder-gray-500 resize-none border-0 focus:outline-none focus:ring-0 outline-none focus-visible:ring-0 shadow-none bg-transparent
                        md:text-base  min-h-[56px] max-h-[200px]`}
            rows={1}
          />
          <div className="-mt-3">
            {isLoading ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-red-500 hover:text-red-400 hover:bg-red-500/10 p-2 cursor-pointer rounded-full transition-all duration-200"
                onClick={onCancel}
              >
                <StopCircle className="h-5 w-5" />
              </Button>
            ) : (
              <Button
                type="submit"
                variant="ghost"
                className={`${isSubmitDisabled
                  ? "text-gray-400"
                  : "text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  } p-2 cursor-pointer rounded-full transition-all duration-200 text-base`}
                disabled={selectedWorkspace === null || selectedDomains === null || isSubmitDisabled}
              >
                Search
                <Send className="h-5 w-5" />
              </Button>
            )}
          </div>

        </div>

      </form>
      <div className="flex flex-row text-xs justify-center text-gray-500 mb-2">
        <p>{"Currently powered by World Bank Data, adding more datasets soon!"}</p>
      </div>
    </React.Fragment>

  );
};
