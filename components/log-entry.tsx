import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject } from "@/lib/content";
import { formatDate } from "@/lib/github";
import type { LogEntry } from "@/lib/types";
import { mdxComponents } from "./mdx-components";
import { TypeBadge } from "./type-badge";

interface LogEntryProps {
  entry: LogEntry;
  compact?: boolean;
  /** Link the title to the entry's permalink. Off on the permalink page itself. */
  linkTitle?: boolean;
}

export function LogEntryView({ entry, compact = false, linkTitle = true }: LogEntryProps) {
  const visibleBody = compact
    ? (entry.body.split(/\n\s*\n/)[0] ?? "").trim()
    : entry.body;
  // Resolve the project by slug so the label shows the canonical title and
  // links to the project page. Falls back to the raw frontmatter string if
  // the value doesn't match a known project.
  const project = entry.project ? getProject(entry.project) : null;

  return (
    <article className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-x-8 gap-y-2 py-7">
      <div className="mono text-[11px] tracking-[0.14em] text-muted dark:text-d-muted">
        {formatDate(entry.date)}
      </div>
      <div>
        <div className="flex items-center gap-3 mb-2">
          <TypeBadge type={entry.type} />
          {entry.project && (
            <span className="mono text-[11px] tracking-[0.14em] text-muted dark:text-d-muted">
              ·{" "}
              {project ? (
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-ink dark:hover:text-d-ink transition-colors"
                >
                  {project.title}
                </Link>
              ) : (
                entry.project
              )}
            </span>
          )}
          {entry.rating && (
            <span className="mono text-[11px] tracking-[0.14em] text-muted dark:text-d-muted">
              · {entry.rating}
            </span>
          )}
        </div>
        <h3 className="serif text-[22px] font-medium leading-snug tracking-tight">
          {linkTitle ? (
            <Link
              href={`/log/${entry.slug}`}
              className="hover:text-accent dark:hover:text-d-accent transition-colors"
            >
              {entry.title}
            </Link>
          ) : (
            entry.title
          )}
        </h3>
        {entry.author && (
          <p className="text-[14px] text-muted dark:text-d-muted mt-1">
            {entry.author}
          </p>
        )}
        <div className="prose-body mt-3 text-[16px] text-ink dark:text-d-ink max-w-[58ch]">
          <MDXRemote source={visibleBody} components={mdxComponents} />
        </div>
      </div>
    </article>
  );
}
