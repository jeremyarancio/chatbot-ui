import { fetchChats, streamResponse } from "@/services/chat";
import type { Message } from "@/types/chat";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const useChats = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["chats"],
    queryFn: fetchChats,
  });
  return { chats: data ?? [], isLoading, isError };
};

export const useChat = (chatId?: string) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [isResponding, setIsResponding] = useState(false);

  const sendRequest = async (prompt: string, documentIds: string[]) => {
    const id = chatId ?? crypto.randomUUID();
    const userMsg: Message = {
      role: "user",
      content: prompt,
      timestamp: new Date(),
      sources: [],
    };
    // Empty assistant placeholder we'll mutate as tokens arrive.
    const assistantMsg: Message = {
      role: "assistant",
      content: "",
      timestamp: new Date(),
      sources: [],
    };

    queryClient.setQueryData<Message[]>(["chat", id], (prev = []) => [
      ...prev,
      userMsg,
      assistantMsg,
    ]);

    if (!chatId) {
      navigate({
        to: "/chat/$chatId",
        params: { chatId: id },
        search: documentIds.length > 0 ? { docIds: documentIds } : {},
        replace: true,
      });
    }

    setIsResponding(true);
    try {
      await streamResponse(
        { conversation_id: id, prompt, document_ids: documentIds },
        (event) => {
          if (event.event === "done") return;
          queryClient.setQueryData<Message[]>(["chat", id], (prev = []) => {
            if (prev.length === 0) return prev;
            const next = [...prev];
            const last = { ...next[next.length - 1] };

            switch (event.event) {
              case "token":
                last.content += event.data;
                break;
              case "replace":
                last.content = event.content;
                break;
              case "metadata":
                last.sources = event.documents.map((document) => ({
                  sharepointId: document.sharepoint_id,
                  filename: document.filename,
                  fileUri: document.file_uri,
                  createdAt: new Date(document.created_at),
                  updatedAt: new Date(document.updated_at),
                  metadata: {
                    verifiedPublished: document.metadata.verified_published,
                    documentType: document.metadata.document_type,
                    responsibleForUpdate:
                      document.metadata.responsibles_for_update,
                    updateIntervalDays: document.metadata.update_interval_days,
                    region: document.metadata.region,
                  },
                }));
                last.traceId = event.trace_id;
                last.agentChoice = event.agent_choice;
                break;
            }

            next[next.length - 1] = last;
            return next;
          });
        },
      );
    } finally {
      setIsResponding(false);
      // Invalidate chat history
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    }
  };

  return { sendRequest, isResponding };
};
