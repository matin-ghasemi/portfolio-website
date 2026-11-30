import { previewEnabled } from "@/data/preview";

export default function PreviewNotice() {
  if (!previewEnabled) return null;
  return <p className="meta-text border-l-2 border-accent pl-3">Development preview · Draft entries may contain fictional placeholders. Verify content and disable preview before publishing.</p>;
}
