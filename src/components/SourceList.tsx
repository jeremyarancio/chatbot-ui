import "@ui5/webcomponents-icons/dist/document.js";
import "@ui5/webcomponents-icons/dist/navigation-right-arrow.js";
import "@ui5/webcomponents-icons/dist/action.js";
import { Icon } from "@ui5/webcomponents-react";
import { toIsoDate } from "@/lib/date";
import type { SourceDocument } from "@/types/chat";

interface SourceListProps {
  sources: SourceDocument[];
}

const SourceList = ({ sources }: SourceListProps) => {
  if (!sources.length) return null;

  console.log(sources);
  return (
    <details className="group/sources mt-2 px-3 transition-all">
      <summary className="flex items-center gap-2 cursor-pointer list-none select-none text-sm text-muted-foreground hover:text-foreground transition-colors">
        <Icon
          name="navigation-right-arrow"
          className="size-3 text-foreground transition-transform group-open/sources:rotate-90"
        />
        <span className="font-semibold text-sm">
          {sources.length} {sources.length === 1 ? "source" : "sources"}
        </span>
      </summary>

      <ul className="mt-3 flex flex-col gap-2 list-none pl-0">
        {sources.map((source, index) => {
          return (
            <li
              key={source.sharepointId}
              className="flex flex-col gap-2 rounded-xl border border-border shadow bg-surface p-3 hover:bg-overlay transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <a
                  href={source.fileUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:underline"
                  title={source.filename}
                >
                  [{index + 1}] {source.filename}
                </a>
                <a
                  href={source.fileUri}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${source.filename}`}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Icon
                    name="action"
                    className="size-4 text-muted-foreground hover:text-foreground"
                  />
                </a>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {source.metadata.documentType && (
                  <span className="rounded-full bg-elevated text-muted-foreground border-border border text-xs p-2">
                    {source.metadata.documentType}
                  </span>
                )}
                {source.metadata.region && (
                  <span className="rounded-full bg-elevated text-muted-foreground border-border border text-xs p-2">
                    {source.metadata.region}
                  </span>
                )}
                {source.metadata.verifiedPublished && (
                  <span className="rounded-full bg-success/40 text-muted-foreground border-border border text-xs p-2">
                    ✓ Verified
                  </span>
                )}
                {source.metadata.updateIntervalDays && (
                  <span className="rounded-full bg-elevated text-muted-foreground border-border border text-xs p-2">
                    {source.metadata.updateIntervalDays}
                  </span>
                )}
              </div>

              <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-300">
                <div className="flex gap-1">
                  <dt className="text-gray-400">Created:</dt>
                  <dd>{toIsoDate(source.createdAt)}</dd>
                </div>
                <div className="flex gap-1">
                  <dt className="text-gray-400">Updated:</dt>
                  <dd>{toIsoDate(source.updatedAt)}</dd>
                </div>
                {source.metadata.responsibleForUpdate?.length > 0 && (
                  <div className="col-span-2 flex gap-1">
                    <dt className="text-gray-400">Responsibles:</dt>
                    <dd>{source.metadata.responsibleForUpdate.join(", ")}</dd>
                  </div>
                )}
              </dl>
            </li>
          );
        })}
      </ul>
    </details>
  );
};

export default SourceList;
