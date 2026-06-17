import "@ui5/webcomponents-icons/dist/paper-plane.js";
import "@ui5/webcomponents-icons/dist/stop.js";
import "@ui5/webcomponents-icons/dist/message-warning.js";
import { Icon } from "@ui5/webcomponents-react";
import { useState } from "react";
import ReactiveStatementModal from "@/components/ReactiveStatementModal";

interface ChatBoxProps {
  onSubmit: (prompt: string, documentIds: string[]) => void;
  selectedDocIds: string[];
  onChangeDocIds: (ids: string[]) => void;
  isLoading?: boolean;
  placeholder?: string;
}

const ChatBox = ({
  onSubmit,
  selectedDocIds,
  onChangeDocIds,
  isLoading = false,
  placeholder = "Reply...",
}: ChatBoxProps) => {
  const [textInput, setTextInput] = useState<string>("");
  const [reactiveStatementDialogOpen, setReactiveStatementDialogOpen] =
    useState<boolean>(false);

  const canSend = textInput.trim().length > 0 && !isLoading;

  const handleSend = () => {
    if (!canSend) return;
    onSubmit(textInput, selectedDocIds);
    setTextInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div className="border-2 border-border bg-surface w-170 rounded-xl p-3 flex flex-col gap-1 shadow-sm">
        <textarea
          className="w-full bg-surface resize-none p-2 outline-none text-foreground border-0 overflow-y-auto field-sizing-content"
          placeholder={placeholder}
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />
        <div className="flex justify-between items-center rounded-r-sm bg-surface h-10 px-2">
          <div className="flex items-center gap-2">
            <button title="Reactive Statements">
              <Icon
                name="message-warning"
                mode="Interactive"
                onClick={() => setReactiveStatementDialogOpen(true)}
                className={`size-5 ${selectedDocIds.length !== 0 && "text-primary-600"} text-foreground`}
              />
            </button>

            {selectedDocIds.length > 0 && (
              <span className="text-xs text-muted-foreground">
                {selectedDocIds.length} attached
              </span>
            )}
          </div>
          <Icon
            name={isLoading ? "stop" : "paper-plane"}
            mode="Interactive"
            onClick={handleSend}
            className={"size-5 text-foreground"}
          />
        </div>
      </div>
      <ReactiveStatementModal
        open={reactiveStatementDialogOpen}
        onClose={() => setReactiveStatementDialogOpen(false)}
        selectedIds={selectedDocIds}
        onConfirm={onChangeDocIds}
      />
    </>
  );
};

export default ChatBox;
