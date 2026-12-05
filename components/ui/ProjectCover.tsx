import type { ProjectCover as Cover } from "@/lib/types";

/** A contained image preserves the full scientific figure or screenshot. */
export default function ProjectCover({ cover }: { cover: Cover }) {
  return (
    <figure className="project-cover">
      <div className="project-cover__media">
        {/* Local static export assets; the fixed media ratio reserves layout space. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
      </div>
    </figure>
  );
}
