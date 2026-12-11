import { getAllLogEntries, getLogEntry } from "@/lib/content";
import { formatDate } from "@/lib/github";
import { ogCard, OG_SIZE } from "@/lib/og-card";
import { TYPE_LABEL } from "@/lib/types";

export const alt = "Log entry";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllLogEntries().map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getLogEntry(slug);
  if (!entry) return ogCard({ eyebrow: "Log", title: "Not found" });

  return ogCard({
    eyebrow: `${TYPE_LABEL[entry.type]} · ${formatDate(entry.date)}`,
    title: entry.title,
    byline: entry.author
      ? [entry.author, entry.rating].filter(Boolean).join(" · ")
      : undefined,
  });
}
