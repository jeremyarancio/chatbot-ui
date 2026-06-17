import { fetchMessages } from "@/services/messages";
import { useQuery } from "@tanstack/react-query";

export const useMessages = (chatId: string) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["chat", chatId],
    queryFn: () => fetchMessages(chatId!),
    enabled: !!chatId,
  });
  return { messages: data ?? [], isLoading, isError };
};
