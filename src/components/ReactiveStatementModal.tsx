import "@ui5/webcomponents-icons/dist/chain-link.js";
import "@ui5/webcomponents-icons/dist/accept.js";
import "@ui5/webcomponents-icons/dist/add.js";
import "@ui5/webcomponents-icons/dist/decline.js";
import { Icon } from "@ui5/webcomponents-react";
import { useReactiveStatements } from "@/hooks/reactiveStatements";
import { toIsoDate } from "@/lib/date";
import { useMemo, useState } from "react";

interface ReactiveStatementModalProps {
  open: boolean;
  onClose: () => void;
  selectedIds: string[];
  onConfirm: (ids: string[]) => void;
}

const ReactiveStatementModal = ({
  open,
  onClose,
  selectedIds,
  onConfirm,
}: ReactiveStatementModalProps) => {
  const { reactiveStatements, isLoading, isError } = useReactiveStatements();
  const [query, setQuery] = useState("");
  // Seeded once on mount. Parent remounts this component (via `key`) when it
  // wants the draft re-seeded — no useEffect-based sync needed.
  const [draftIds, setDraftIds] = useState<string[]>(selectedIds);

  const toggleDraft = (id: string) => {
    setDraftIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = q
      ? reactiveStatements.filter((rs) => rs.filename.toLowerCase().includes(q))
      : reactiveStatements;
    return [...matched].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );
  }, [reactiveStatements, query]);

  const handleDeselectAll = () => {
    setDraftIds([]);
  };

  const handleConfirm = () => {
    onConfirm(draftIds);
    onClose();
  };

  return (
    //backdrop
    <div
      onClick={onClose}
      className={`fixed inset-0 flex justify-center
      items-center transition-colors
      ${open ? "visible bg-background/60" : "invisible"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()} //Prevent close on click on Modal
        className={`relative bg-surface text-foreground rounded-xl shadow p-4 transition-all
        w-200 max-h-8/10 flex flex-col gap-4 overflow-hidden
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
            Reactive Statements
          </h2>
          <p className="text-sm text-muted-foreground">
            Pin one to load it into the conversation’s context.
          </p>
        </div>
        {/* Search Bar*/}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search…"
          className="w-full rounded border border-border px-3 py-2 text-sm
          text-foreground bg-elevated placeholder-muted-foreground"
        />
        {/* List */}
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-2 pr-1">
          {isLoading && (
            <p className="text-sm text-muted-foreground">Loading…</p>
          )}

          {isError && (
            <p className="text-sm text-danger">
              Failed to load reactive statements.
            </p>
          )}

          {!isLoading && !isError && filtered.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No statements found.
            </p>
          )}

          {filtered.map((rs) => {
            const selected = draftIds.includes(rs.id);
            return (
              <button
                key={rs.id}
                type="button"
                onClick={() => toggleDraft(rs.id)}
                className={`text-left rounded-xl p-3 hover:cursor-pointer
                  shadow border border-border hover:bg-overlay
                  flex items-center justify-between gap-3
                  ${selected ? "bg-overlay" : "bg-elevated"}`}
              >
                <div className="flex1 flex flex-col gap-3 min-w-0">
                  <p className="font-semibold text-foreground">{rs.filename}</p>
                  <div className="flex justify-start items-center gap-4 text-sm">
                    <span
                      className={`px-2 py-0.5 rounded shadow text-muted-foreground ${
                        rs.verified ? "bg-success" : "bg-elevated"
                      }`}
                    >
                      {rs.verified ? "Verified" : "Unverified"}
                    </span>
                    <span className="text-muted-foreground">
                      {toIsoDate(rs.updatedAt)}
                    </span>
                    <a
                      href={rs.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-info hover:underline"
                    >
                      <Icon
                        className="size-4 text-muted-foreground"
                        name="chain-link"
                      />
                      Link
                    </a>
                  </div>
                </div>
                <span
                  aria-label={selected ? "Selected" : "Not selected"}
                  className={`flex items-center justify-center
                    size-8 rounded-full border
                    ${
                      selected
                        ? "bg-success border-success text-foreground"
                        : "bg-primary-600 text-foreground border-elevated"
                    }`}
                >
                  <Icon
                    className="size-4 text-foreground"
                    name={selected ? "accept" : "add"}
                  />
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex justify-end gap-4 items-center p-1">
          <button
            className="rounded-2xl text-muted-foreground p-2 hover:cursor-pointer hover:text-foreground"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className={`rounded-2xl ${draftIds.length > 0 && "hover:bg-overlay hover:cursor-pointer"} p-2 disabled:opacity-50`}
            disabled={draftIds.length === 0}
            onClick={handleDeselectAll}
          >
            Deselect all
          </button>
          <button
            className="rounded-2xl bg-success/60 text-foreground p-2 hover:cursor-pointer hover:bg-success/80"
            onClick={handleConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReactiveStatementModal;
