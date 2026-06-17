import "@ui5/webcomponents-icons/dist/decline.js";
import { Icon } from "@ui5/webcomponents-react";
import { useState } from "react";

const OTHER = "Other (please specify)";

const POSITIVE_OPTIONS = [
  "The answer is useful",
  "The answer is accurate and cited",
  OTHER,
];

const NEGATIVE_OPTIONS = [
  "The answer is inaccurate but cited documents are relevant",
  "The answer is inaccurate and documents are missing",
  OTHER,
];

interface FeedbackDialogProps {
  open: boolean;
  isHelpful: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}

const FeedbackDialog = ({
  open,
  isHelpful,
  onClose,
  onSubmit,
}: FeedbackDialogProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [otherText, setOtherText] = useState("");

  const MIN_OTHER_LENGTH = 5;
  const MAX_OTHER_LENGTH = 300;

  const options = isHelpful ? POSITIVE_OPTIONS : NEGATIVE_OPTIONS;
  const isOther = selectedOption === OTHER;
  const otherLength = otherText.trim().length;
  const canSubmit =
    selectedOption !== null &&
    (!isOther ||
      (otherLength >= MIN_OTHER_LENGTH && otherLength <= MAX_OTHER_LENGTH));

  const handleSubmit = () => {
    if (!canSubmit || selectedOption === null) return;
    console.log("Submit");
    const reason = isOther ? otherText.trim() : selectedOption;
    onSubmit(reason);
  };

  return (
    //backdrop
    <div
      onClick={onClose}
      className={`fixed inset-0 flex justify-center
      items-center transition-colors z-50
      ${open ? "visible bg-background/60" : "invisible"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative bg-surface border border-border rounded-xl shadow p-8 transition-all
        w-120 max-w-9/10 flex flex-col gap-4 overflow-hidden
        ${open ? "scale-100 opacity-100" : "scale-125 opacity-0"}`}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 hover:cursor-pointer text-sm px-2 py-1"
        >
          <Icon
            name="decline"
            className="size-6 text-muted-foreground hover:text-foreground"
          />
        </button>
        {/* Title */}
        <div>
          <h2 className="text-foreground text-lg font-semibold">
            {isHelpful ? "What was good?" : "What went wrong?"}
          </h2>
          <p className="text-sm text-muted-foreground">
            Your feedback helps us improve answer quality.
          </p>
        </div>
        {/* Options */}
        <div className="flex flex-col gap-2">
          {options.map((opt) => (
            <label
              key={opt}
              className={`flex items-center gap-3 text-foreground rounded-lg border border-border px-3 py-2 text-sm hover:cursor-pointer hover:bg-overlay ${
                selectedOption === opt ? "bg-overlay" : "bg-elevated"
              }`}
            >
              <input
                type="radio"
                name="feedback-reason"
                value={opt}
                checked={selectedOption === opt}
                onChange={() => setSelectedOption(opt)}
                className="accent-primary-500"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        {isOther && (
          <div className="flex flex-col gap-1">
            <textarea
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
              placeholder="Please specify…"
              rows={3}
              minLength={MIN_OTHER_LENGTH}
              maxLength={MAX_OTHER_LENGTH}
              className="w-full rounded border border-border px-3 py-2 text-sm
              text-foreground bg-elevated placeholder-muted-foreground resize-none"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>
                {otherLength < MIN_OTHER_LENGTH
                  ? `At least ${MIN_OTHER_LENGTH} characters`
                  : ""}
              </span>
              <span>
                {otherLength}/{MAX_OTHER_LENGTH}
              </span>
            </div>
          </div>
        )}
        {/* Footer */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={handleSubmit}
            className={`rounded px-3 py-1.5 text-sm shadow ${
              canSubmit
                ? "bg-success/60 hover:bg-success text-foreground cursor-pointer"
                : "bg-elevated text-muted-foreground"
            }`}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackDialog;
