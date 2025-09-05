import { getWorkspace, getDomain } from "@/features/ChatPlayground/service";
import { updateTitle, deleteChat } from "@/features/ChatPlayground/service";
import { getHistory, getChatHistory } from "@/features/ChatPlayground/service";
import { useState, useEffect, useCallback } from "react";

export interface Workspace {
  workspace_id: string;
  workspace_name: string;
}

export interface Domain {
  domain_id: string;
  domain_name: string;
}

interface ChatHistory {
  id: string;
  title: string;
  created_at: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const useChatHook = () => {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<string | null>(null);
  const [domains, setDomains] = useState<Domain[]>([]);
  const [selectedDomains, setSelectedDomains] = useState<string | null>(null);
  const [chatHistories, setChatHistories] = useState<ChatHistory[]>([]);
  const [currentThreadId, setCurrentThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch workspaces on mount
  useEffect(() => {
    const fetchWorkspaces = async () => {
      // try {
      //   setLoading(true);
      //   const data = await getWorkspace();
      //   setWorkspaces(data);
      //   setLoading(false);
      // } catch (error) {
      //   console.error(error);
      //   setError("Failed to fetch workspaces");
      //   setLoading(false);
      // }
      setSelectedWorkspace("71f6b9a5-9600-414f-a54b-50f111ff0508");
      setSelectedDomains("70e6f5d6-b659-4b1e-be71-9b789923f97b");
    };

    fetchWorkspaces();
  }, []);

  // Fetch chat history on mount
  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        setLoading(true);
        const data = await getHistory();
        setChatHistories(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError("Failed to fetch chat history");
        setLoading(false);
      }
    };

    fetchChatHistory();
  }, []);

  // Function to fetch domains when workspace is selected
  const fetchDomains = useCallback(async (workspaceId: string) => {
    try {
      setLoading(true);
      const data = await getDomain({ workspace_id: workspaceId });
      setDomains(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError("Failed to fetch domains");
      setLoading(false);
    }
  }, []);

  // Handle workspace selection
  const handleWorkspaceSelect = useCallback((workspaceId: string | null) => {
    setSelectedWorkspace(workspaceId);
    setSelectedDomains(null);
    if (workspaceId) {
      fetchDomains(workspaceId);
    }
  }, [fetchDomains]);

  // Handle domain selection
  const handleDomainSelect = useCallback((domainId: string | null) => {
    setSelectedDomains(domainId);
  }, []);

  // Load specific chat history
  const loadChatHistory = useCallback(async (chatHistoryId: string) => {
    try {
      setLoading(true);
      const data = await getChatHistory({ conversation_id: chatHistoryId });
      setMessages(data.messages);
      setCurrentThreadId(data.thread_id);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError("Failed to load chat history");
      setLoading(false);
    }
  }, []);


  // Update chat title
  const handleUpdateTitle = useCallback(async (threadId: string, newTitle: string) => {
    try {
      setLoading(true);
      await updateTitle({ thread_id: threadId, new_title: newTitle });
      setChatHistories(prev =>
        prev.map(chat =>
          chat.id === threadId ? { ...chat, title: newTitle } : chat
        )
      );
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError("Failed to update title");
      setLoading(false);
    }
  }, []);

  // Delete chat
  const handleDeleteChat = useCallback(async (threadId: string) => {
    try {
      setLoading(true);
      await deleteChat({ conversation_id: threadId });
      setChatHistories(prev => prev.filter(chat => chat.id !== threadId));
      if (currentThreadId === threadId) {
        setCurrentThreadId(null);
        setMessages([]);
      }
      setLoading(false);
    } catch (error) {
      console.error(error);
      setError("Failed to delete chat");
      setLoading(false);
    }
  }, [currentThreadId]);


  return {
    workspaces,
    domains,
    selectedWorkspace,
    selectedDomains,
    chatHistories,
    messages,
    currentThreadId,
    loading,
    error,
    handleWorkspaceSelect,
    handleDomainSelect,
    loadChatHistory,
    handleUpdateTitle,
    handleDeleteChat,
  };
};

export default useChatHook;

