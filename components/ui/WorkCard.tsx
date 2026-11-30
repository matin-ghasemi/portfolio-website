import Link from "next/link";
import { workHref, displayPeriod } from "@/lib/content";
import type { WorkCollection, WorkRecord, ResearchRecord } from "@/lib/types";
import { Stack, EntryMeta, workKind } from "./EntryMeta";
import { ResourceLinks } from "./ResourceLinks";

export default function WorkCard({ entry, collection, heading: Heading = "h3" }: {
  entry: WorkRecord | ResearchRecord; collection: WorkCollection; heading?: "h2" | "h3";
}) {
  const href = workHref(entry, collection);
  const kind = workKind(entry, collection);
  return (
    <article id={`${collection}-${entry.id}`} className="min-w-0 scroll-mt-6 space-y-2 py-5">
      <EntryMeta tags={entry.tags} kind={kind} draft={entry.draft} period={displayPeriod(entry)} />
      <Heading className="entry-title">{href ? <Link href={href} className="text-link">{entry.title}</Link> : entry.title}</Heading>
      <p className="wrap-anywhere">{entry.summary}</p>
      <Stack tags={entry.stack} />
      <ResourceLinks links={entry.links} />
    </article>
  );
}
