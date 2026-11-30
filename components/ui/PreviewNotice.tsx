import SideNote from "./SideNote";
import { content } from "@/lib/content";
export default function PreviewNotice() {
  if (!content.preview) return null;
  return <SideNote><p>Development preview · Draft entries may contain fictional placeholders. Verify content and disable preview before publishing.</p></SideNote>;
}
