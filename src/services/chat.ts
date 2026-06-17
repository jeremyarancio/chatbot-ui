import { apiClient, fetchCsrfToken, invalidateCsrfToken } from "@/lib/axios";
import type {
  AssistantStreamEvent,
  QueryPayload,
} from "@/services/schemas/assistant";
import type { ChatSchema } from "@/services/schemas/chat";
import type { Chat } from "@/types/chat";
import { fetchEventSource } from "@microsoft/fetch-event-source";

export const fetchChats = async (): Promise<Chat[]> => {
  const { data } = await apiClient.get<ChatSchema[]>("/conversations");
  return data.map((chat) => ({
    chatId: chat.conversation_id,
    title: chat.title,
    lastUpdated: new Date(chat.last_updated),
  }));
};

export const streamResponse = async (
  query: QueryPayload,
  onEvent: (e: AssistantStreamEvent) => void,
  signal?: AbortSignal,
) => {
  // `fetchEventSource` bypasses axios, so the CSRF interceptor can't add
  // the header for us — pull the token from the same cache the interceptor
  // uses to keep behaviour consistent.
  const csrfToken = await fetchCsrfToken();

  await fetchEventSource("/api/process_request", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-csrf-token": csrfToken,
    },
    body: JSON.stringify(query),
    signal,
    onmessage(ev) {
      const event: AssistantStreamEvent = JSON.parse(ev.data);
      onEvent(event);
    },
    onerror(err) {
      invalidateCsrfToken();
      console.error("SSE Error: ", err);
      throw err;
    },
  });
};
