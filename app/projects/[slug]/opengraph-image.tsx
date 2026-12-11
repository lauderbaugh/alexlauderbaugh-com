import { getAllProjects, getProject } from "@/lib/content";
import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Project";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return ogCard({ eyebrow: "Projects", title: "Not found" });

  return ogCard({
    eyebrow: `${project.status} · ${project.category}`,
    title: project.title,
    byline: project.summary,
  });
}
