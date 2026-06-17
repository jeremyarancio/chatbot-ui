import "@ui5/webcomponents-icons/dist/copy.js";
import "@ui5/webcomponents-icons/dist/accept.js";
import "@ui5/webcomponents-icons/dist/thumb-up.js";
import "@ui5/webcomponents-icons/dist/thumb-down.js";
import { Icon } from "@ui5/webcomponents-react";
import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import FeedbackDialog from "@/components/FeedbackDialog";
import SourceList from "@/components/SourceList";
import { useFeedback } from "@/hooks/feedback";
import type { SourceDocument } from "@/types/chat";

interface ChatMessageProps {
  content: string;
  role: "assistant" | "user";
  sources: SourceDocument[];
  traceId?: string;
}

const ChatMessage = ({ content, role, sources, traceId }: ChatMessageProps) => {
  const showSources = role === "assistant" && !!sources?.length;
  const [copied, setCopied] = useState(false);
  const [isHelpful, setIsHelpful] = useState<boolean | undefined>();
  const [isFeedbackSubmitted, setIsFeedbackSubmitted] = useState(false);
  const sendFeedbackMutation = useFeedback();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFeedbackSubmit = (rationale: string) => {
    if (isHelpful === undefined || !traceId) return;
    sendFeedbackMutation.mutate(
      {
        isHelpful,
        rationale: rationale,
        traceId,
      },
      {
        onSuccess: () => setIsFeedbackSubmitted(true),
      },
    );
  };

  const isAssistant = role === "assistant";
  const actionsVisible = copied || isFeedbackSubmitted;

  return (
    <div className="group">
      {role === "user" ? (
        <div className="inline-block text-foreground p-4 mb-3 min-w-32 max-w-160 bg-surface border-border border shadow-sm rounded-2xl">
          <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
        </div>
      ) : (
        <div className="inline-block w-full p-4">
          <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
        </div>
      )}
      <div
        className={`flex justify-end items-center gap-2 ${
          actionsVisible ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        } transition-all pr-3`}
      >
        {copied && (
          <span className="text-xs text-muted-foreground">Copied</span>
        )}
        {isFeedbackSubmitted && (
          <span className="text-xs text-muted-foreground">
            Thanks for your feedback
          </span>
        )}
        <Icon
          name={copied ? "accept" : "copy"}
          className={`size-4 hover:cursor-pointer ${
            copied ? "text-success" : "text-foreground"
          }`}
          onClick={handleCopy}
        />
        {isAssistant && (
          <>
            <Icon
              name="thumb-up"
              className={`size-4 ${
                isFeedbackSubmitted
                  ? isHelpful
                    ? "text-success pointer-events-none"
                    : "text-foreground pointer-events-none"
                  : "text-muted-foreground hover:cursor-pointer"
              }`}
              onClick={() => setIsHelpful(true)}
            />
            <Icon
              name="thumb-down"
              className={`size-4 ${
                isFeedbackSubmitted
                  ? !isHelpful
                    ? "text-danger pointer-events-none"
                    : "text-foreground pointer-events-none"
                  : "text-muted-foreground hover:cursor-pointer"
              }`}
              onClick={() => setIsHelpful(false)}
            />
          </>
        )}
      </div>
      {showSources && <SourceList sources={sources} />}
      {isAssistant && (
        <FeedbackDialog
          open={isHelpful !== undefined && !isFeedbackSubmitted}
          isHelpful={isHelpful ?? true}
          onClose={() => setIsHelpful(undefined)}
          onSubmit={handleFeedbackSubmit}
        />
      )}
    </div>
  );
};

export default ChatMessage;
