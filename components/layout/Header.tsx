
import Link from "next/link";
import Container from "./Container";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="relative z-50 bg-surface">
      <Container>
        <div className="flex min-h-20 items-center justify-between gap-6">

          <Link
            href="/"
            className="shrink-0 text-xl font-bold tracking-tight text-foreground"
          >
            Your Name
            <span className="text-accent">.</span>
          </Link>

          <Navigation />

        </div>
      </Container>
    </header>
  );
}
