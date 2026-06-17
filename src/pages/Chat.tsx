import ChatBox from "@/components/ChatBox";
import ChatMessage from "@/components/ChatMessage";
import ChatSkeleton from "@/components/ChatSkeleton";
import { useChat } from "@/hooks/chat";
import { useMessages } from "@/hooks/messages";
import { useDocSelection } from "@/hooks/useDocSelection";
import { useParams, useSearch } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

const Chat = () => {
  const { chatId } = useParams({
    from: "/chat/$chatId",
  });
  const { docIds } = useSearch({ strict: false });
  const { messages, isLoading, isError } = useMessages(chatId);
  const { sendRequest, isResponding } = useChat(chatId);
  const { selectedDocIds, setSelectedDocIds } = useDocSelection(docIds ?? []);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isResponding]);

  if (isLoading) {
    return <ChatSkeleton />;
  }
  if (isError) {
    return (
      <div className="flex justify-center py-10 text-red-600">
        Failed to load messages
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 px-5 items-center">
      <div className="flex flex-col gap-2 py-10 pb-40 w-full max-w-3xl">
        {messages.map((message, i) => (
          <div
            key={i}
            className={`p-2 ${message.role === "assistant" ? "self-center w-full" : "self-end"}`}
          >
            <ChatMessage
              role={message.role}
              content={message.content}
              sources={message.sources}
              traceId={message.traceId}
            />
          </div>
        ))}
        {(isResponding || messages[messages.length - 1]?.content === "") && (
          <span className="inline-flex gap-1 items-center h-5">
            <span className="size-1.5 rounded-full bg-gray-500 animate-bounce [animation-delay:-0.3s]" />
            <span className="size-1.5 rounded-full bg-gray-500 animate-bounce [animation-delay:-0.15s]" />
            <span className="size-1.5 rounded-full bg-gray-500 animate-bounce" />
          </span>
        )}
        <div ref={bottomRef} className="scroll-mb-40" />
      </div>
      <div className="fixed bottom-4 self-center">
        <ChatBox
          isLoading={isResponding}
          onSubmit={(prompt) => sendRequest(prompt, selectedDocIds)}
          selectedDocIds={selectedDocIds}
          onChangeDocIds={setSelectedDocIds}
        />
      </div>
    </div>
  );
};

export default Chat;
