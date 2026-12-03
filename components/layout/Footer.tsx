import { content } from "@/lib/content";
import Link from "next/link";
import Container from "./Container";
import ProfileLinks from "@/components/ui/ProfileLinks";

export default function Footer() {
  return (
    <footer className="border-t border-border meta-text">
      <Container className="site-footer-content flex flex-wrap items-center justify-between gap-x-6 py-3">
        <p className="min-w-0">
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="inline-flex min-h-11 items-center hover:underline">{content.profile.name}</Link>
        </p>
        <ProfileLinks variant="footer" />
      </Container>
    </footer>
  );
}
