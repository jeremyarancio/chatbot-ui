import { apiClient } from "@/lib/axios";
import type { MessageSchema } from "@/services/schemas/chat";
import type { Message } from "@/types/chat";

export const fetchMessages = async (chatId: string) => {
  const { data } = await apiClient.get<MessageSchema[]>(
    `/conversations/${chatId}/messages`,
  );
  const messages: Message[] = data.map((message) => ({
    role: message.role,
    content: message.content,
    timestamp: message.timestamp,
    traceId: message.trace_id,
    sources: [], //TODO
  }));
  return messages;
};
