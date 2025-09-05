import axios from "@/config/axiosConfig";


export const getWorkspace = async () => {
  try {
    const res = await axios.get(`/workspace/chat/config-workspace`);
    return res.data.data;
  } catch (err) {
    console.error("workspace config error:", err);
    throw err;
  }
};

export const getDomain = async ({ workspace_id }: { workspace_id: string }) => {
  try {
    const res = await axios.get(
      `/workspace/${workspace_id}/chat/config-domains`
    );
    return res.data.data;
  } catch (err) {
    console.error("domain config error:", err);
    throw err;
  }
};

export interface ChatPayload {
  user_query: string;
  response_type: string[];
  thread_id?: string;
  workspace_id?: string;
  domain_id?: string;
}

export const chat = async ({ payload, controller }: { payload: ChatPayload, controller: AbortController }) => {
  try {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    const token = userInfo?.access_token;
    
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    
    // Use fetch for streaming support
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/op_chat/stream`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        user_query: payload.user_query,
        workspace_id: payload.workspace_id || "71f6b9a5-9600-414f-a54b-50f111ff0508",
        domain_id: payload.domain_id || "70e6f5d6-b659-4b1e-be71-9b789923f97b",
        response_type: payload.response_type,
        thread_id: payload.thread_id
      }),
      signal: controller.signal,
    });
    
    if (!res.ok) {
      // Handle 401 like axios config does
      if (res.status === 401) {
        localStorage.removeItem("userInfo");
        document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        window.location.href = "/login";
      }
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    return res;
  } catch (err) {
    console.error("chat error:", err);
    throw err;
  }
};

export const getHistory = async () => {
  try {
    const res = await axios.get(`/op_chat/history`);
    return res.data.data;
  } catch (err) {
    console.error("history error:", err);
    throw err;
  }
};

export const getChatHistory = async ({
  conversation_id,
}: {
  conversation_id: string;
}) => {
  try {
    const res = await axios.get(`/op_chat/history/${conversation_id}`);
    return res.data;
  } catch (err) {
    console.error("history error:", err);
    throw err;
  }
};

interface UpdateTitlePayload {
  thread_id: string;
  new_title: string;
}

export const updateTitle = async ({
  thread_id,
  new_title,
}: UpdateTitlePayload) => {
  try {
    const res = await axios.put(`/op_chat/history/update_title`, {
      thread_id,
      new_title,
    });
    return res.data.data;
  } catch (err) {
    console.error("update title error:", err);
    throw err;
  }
};

export const deleteChat = async ({ conversation_id }: { conversation_id: string }) => {
  try {
    const res = await axios.put(`/op_chat/history/${conversation_id}/delete`);
    return res.data.data;
  } catch (err) {
    console.error("delete chat history error:", err);
    throw err;
  }
};
