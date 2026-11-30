import { content } from "@/lib/content";
import Link from "next/link";
import Container from "./Container";
import ProfileLinks from "@/components/ui/ProfileLinks";

export default function Footer() {
  return (
    <footer className="border-t border-border meta-text">
      <Container className="flex flex-col items-start py-3 min-[56rem]:flex-row min-[56rem]:flex-wrap min-[56rem]:items-center min-[56rem]:justify-between min-[56rem]:gap-x-8">
        <p className="min-w-0">
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="inline-flex min-h-11 items-center hover:underline">{content.profile.name}</Link>
        </p>
        <ProfileLinks />
      </Container>
    </footer>
  );
}
