
import Link from "next/link";

import Container from "./Container";
import Navigation from "./Navigation";
import { profile } from "@/data/profile";

export default function Header() {
  return (
    <header className="relative z-50 border-b border-border bg-background">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-6">

          <Link
            href="/"
            className="shrink-0 font-serif text-xl font-semibold tracking-tight text-foreground"
          >
            {profile.name}
          </Link>

          <Navigation />

        </div>
      </Container>
    </header>
  );
}