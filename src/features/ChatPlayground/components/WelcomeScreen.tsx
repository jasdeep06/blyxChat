import { InputForm } from "./InputForm";
import { useState } from "react";
import Image from "next/image";
import { Workspace } from "@/features/ChatPlayground/lib/useChatHook";
import { Domain } from "@/features/ChatPlayground/lib/useChatHook";
import { Loader2 } from "lucide-react";

interface WelcomeScreenProps {
  handleSubmit: (submittedInputValue: string) => void;
  onCancel: () => void;
  isLoading: boolean;
  workspaces: Workspace[];
  domains: Domain[];
  selectedWorkspace: string | null;
  selectedDomains: string | null;
  loading: boolean;
  handleWorkspaceSelect: (workspaceId: string) => void;
  handleDomainSelect: (domainId: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  handleSubmit,
  onCancel,
  isLoading,
  workspaces,
  domains,
  selectedWorkspace,
  selectedDomains,
  loading,
  handleWorkspaceSelect,
  handleDomainSelect,
}) => {
  const [preset, setPreset] = useState<string>("");
  const suggestions = [
    "For the top 5 fastest growing countries of 2023, what are their exports and services for the same year, their total GDP and exports percentage as a percentage of total gdp?",
    "Which countries in Sub-Saharan Africa had the highest exports per capita in 2023? How does this compare with their GDP per capita in the same year?",
    "For the top 5 fastest-growing economies in 2023, what were their school enrollment rates (primary/secondary) and how do these compare with their GDP per capita in the same year?",
    "Among the top 10 exporters in 2023, which countries had the highest share of services in total exports?"
  ];

  return (
    <div className="relative h-full flex flex-col items-center justify-center text-center px-4 flex-1 w-full max-w-3xl mx-auto gap-2">
      <div className="top-4 left-4">
        <Image src="/logo.png" alt="Logo" width={200} height={200} />
      </div>
      <div>
        <p className="text-xl md:text-2xl text-gray-600">
          How can I help you today?
        </p>
      </div>

      <div className="w-full">
        <InputForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          onCancel={onCancel}
          hasHistory={false}
          workspaces={workspaces}
          domains={domains}
          selectedWorkspace={selectedWorkspace}
          selectedDomains={selectedDomains}
          loading={loading}
          handleWorkspaceSelect={handleWorkspaceSelect}
          handleDomainSelect={handleDomainSelect}
          presetValue={preset}
        />
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
        {suggestions.map((q) => (
          <button
            key={q}
            onClick={() => setPreset(q)}
            className="px-3 py-3 rounded-4xl border border-gray-200 bg-white hover:bg-gray-50 text-sm text-gray-700 text-center"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};