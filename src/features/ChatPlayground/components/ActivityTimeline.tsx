import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Activity, Info, Search, TextSearch, Brain, Pen, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export interface ProcessedEvent {
  title: string;
  data: any;
}

interface ActivityTimelineProps {
  processedEvents: ProcessedEvent[];
  isLoading: boolean;
}

export function ActivityTimeline({ processedEvents, isLoading }: ActivityTimelineProps) {
  const [isTimelineCollapsed, setIsTimelineCollapsed] = useState<boolean>(false);
  const reasoningTimelineRef = useRef<HTMLDivElement>(null);



  const getEventIcon = (title: string, index: number) => {
    if (index === 0 && isLoading && processedEvents.length === 0) {
      return <Loader2 className="h-4 w-4 text-gray-500 animate-spin" />;
    }
    if (title.toLowerCase().includes("generating")) {
      return <TextSearch className="h-4 w-4 text-blue-500" />;
    } else if (title.toLowerCase().includes("thinking")) {
      return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
    } else if (title.toLowerCase().includes("reflection")) {
      return <Brain className="h-4 w-4 text-purple-500" />;
    } else if (title.toLowerCase().includes("research")) {
      return <Search className="h-4 w-4 text-green-500" />;
    } else if (title.toLowerCase().includes("finalizing")) {
      return <Pen className="h-4 w-4 text-orange-500" />;
    }
    return <Activity className="h-4 w-4 text-gray-500" />;
  };

  useEffect(() => {
    if (!isLoading && processedEvents.length !== 0) {
      setIsTimelineCollapsed(true);
    }

    if (reasoningTimelineRef.current) {
      reasoningTimelineRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [isLoading, processedEvents]);

  return (
    <Card className="border border-gray-200 rounded-lg bg-white shadow-sm max-h-96">
      <CardHeader className="pb-3">
        <CardDescription className="flex items-center justify-between">
          <div
            className="flex items-center justify-start text-sm w-full cursor-pointer gap-2 text-gray-700 hover:text-gray-900 transition-colors"
            onClick={() => setIsTimelineCollapsed(!isTimelineCollapsed)}
          >
            <Activity className="h-4 w-4" />
            Research
            {isTimelineCollapsed ? (
              <ChevronDown className="h-4 w-4 ml-auto" />
            ) : (
              <ChevronUp className="h-4 w-4 ml-auto" />
            )}
          </div>
        </CardDescription>
      </CardHeader>
      {!isTimelineCollapsed && (
        <ScrollArea className="max-h-96 overflow-y-auto">
          <CardContent>
            {isLoading && processedEvents.length === 0 && (
              <div className="relative pl-8 pb-4">
                <div className="absolute left-3 top-3.5 h-full w-0.5 bg-gray-200" />
                <div className="absolute left-0.5 top-2 h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center ring-4 ring-blue-50">
                  <Loader2 className="h-3 w-3 text-white animate-spin" />
                </div>
                <div>
                  <p className="text-sm text-gray-700 font-medium">
                    Searching...
                  </p>
                </div>
              </div>
            )}
            {processedEvents.length > 0 ? (
              <div className="space-y-0">
                {processedEvents.map((eventItem, index) => (
                  <div key={index} className="relative pl-8 pb-4">
                    {index < processedEvents.length - 1 ||
                    (isLoading && index === processedEvents.length - 1) ? (
                      <div className="absolute left-3 top-3.5 h-full w-0.5 bg-gray-200" />
                    ) : null}
                    <div className="absolute left-0.5 top-2 h-6 w-6 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
                      {getEventIcon(eventItem.title, index)}
                    </div>
                    <div>
                      <p className="text-sm text-gray-800 font-medium mb-0.5">
                        {eventItem.title}
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {typeof eventItem.data === "string"
                          ? eventItem.data
                          : Array.isArray(eventItem.data)
                          ? (eventItem.data as string[]).join(", ")
                          : JSON.stringify(eventItem.data)}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && processedEvents.length > 0 && (
                  <div className="relative pl-8 pb-4">
                    <div className="absolute left-0.5 top-2 h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center ring-4 ring-blue-50">
                      <Loader2 className="h-3 w-3 text-white animate-spin" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-700 font-medium">
                        Searching...
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : !isLoading ? ( // Only show "No activity" if not loading and no events
              <div className="flex flex-col items-center justify-center h-full text-gray-500 pt-10">
                <Info className="h-6 w-6 mb-3" />
                <p className="text-sm">No activity to display.</p>
                <p className="text-xs text-gray-400 mt-1">
                  Timeline will update during processing.
                </p>
              </div>
            ) : null}
          </CardContent>
          <div ref={reasoningTimelineRef} />
        </ScrollArea>
      )}
    </Card>
  );
}
