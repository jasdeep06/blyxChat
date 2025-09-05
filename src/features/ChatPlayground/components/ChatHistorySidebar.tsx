import React, { useState, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { MessageSquare, Trash2, Loader2, Plus } from "lucide-react";
import { getHistory } from "../service";

interface ChatHistoryItem {
  id: string;
  created_date: string;
  last_updated_date: string;
  title: string;
  workspace_id: string;
  domain_id: string;
}

interface ChatHistorySidebarProps {
  onSelectChat: (chatId: string) => void;
  onNewChat?: () => void;
  currentChatId?: string;
  currentTitle?: string;
}

export function ChatHistorySidebar({ 
  onSelectChat, 
  onNewChat,
  currentChatId,
  currentTitle,
}: ChatHistorySidebarProps) {
  const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchChatHistory();
  }, []);

  useEffect(() => {
    if (currentTitle) {
      setChatHistory(prev => {
        return [{ 
          id: crypto.randomUUID(), 
          title: currentTitle, 
          workspace_id: "", 
          domain_id: "",
          created_date: new Date().toISOString(),
          last_updated_date: new Date().toISOString()
        }, ...prev];
      })
    }
  }, [currentTitle]);

  const fetchChatHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getHistory();
      setChatHistory(response || []);
    } catch (err) {
      console.error("Failed to fetch chat history:", err);
      setError("Failed to load chat history");
    } finally {
      setLoading(false);
    }
  };
  const handleChatSelect = (chatId: string) => {
    onSelectChat(chatId);
  };

  const handleDeleteChat = (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    // TODO: Implement delete functionality
    console.log("Delete chat:", chatId);
  };

  const truncateText = (text: string, maxLength: number = 30) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + "...";
  };

  return (
    <div>
      <div className={`
         bg-white border-r  transition-transform duration-300 ease-in-out overflow-y-auto
        ${'translate-x-0'}
      `}
      style={{ height: "calc(100vh)", width: "300px" }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-gray-600" />
            <h2 className="font-semibold text-gray-900">Chat History</h2>
          </div>
          {onNewChat && (
            <Button
              onClick={onNewChat}
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100"
            >
              <Plus className="h-4 w-4 text-gray-600" />
            </Button>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-6 w-6 animate-spin text-gray-500 mr-2" />
              <span className="text-gray-600">Loading history...</span>
            </div>
          ) : error ? (
            <div className="p-4 text-center">
              <div className="text-red-500 text-sm mb-2">{error}</div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={fetchChatHistory}
                className="text-xs"
              >
                Try Again
              </Button>
            </div>
          ) : chatHistory.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p className="text-sm">No chat history yet</p>
              <p className="text-xs text-gray-400 mt-1">Start a conversation to see your history</p>
            </div>
          ) : (
            <ScrollArea className="h-full">
              <div className="p-2">
                {chatHistory.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => handleChatSelect(chat.id)}
                    className={`
                      group relative p-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-50
                      ${currentChatId === chat.id ? 'bg-blue-50 border border-blue-200' : 'border border-transparent'}
                    `}
                  >
                    {/* Chat Title */}
                    <div className="flex items-start justify-between">
                      <h3 className={`text-sm font-medium pr-2 whitespace-nowrap overflow-hidden text-ellipsis ${currentChatId === chat.id ? 'text-blue-700' : 'text-gray-700'}`}>{truncateText(chat.title)}</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleDeleteChat(e, chat.id)}
                        className="opacity-0 group-hover:opacity-100 h-6 w-6 text-gray-400 hover:text-red-500 transition-all duration-200"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>

                    {/* Date and Time */}
                    {/* <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      <span>{formatDate(chat.last_updated_date)}</span>
                    </div> */}

                    {/* Active Indicator */}
                    {currentChatId === chat.id && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </div>

        {/* Footer */}
        {/* <div className="border-t border-gray-200 p-3">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={fetchChatHistory}
            className="w-full text-xs"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin mr-2" />
                Refreshing...
              </>
            ) : (
              "Refresh History"
            )}
          </Button>
        </div> */}
      </div>
    </div>
  );
}
