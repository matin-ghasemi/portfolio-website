import Link from "next/link";
import Container from "./Container";
import Navigation from "./Navigation";
import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";

export default function Header() {
  return (
    <header className="relative z-50 border-b border-border bg-background">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4">
          <Link href="/" className="site-brand inline-flex min-h-11 min-w-0 items-center wrap-anywhere">{profile.name}</Link>
          <Navigation navigation={navigation} />
        </div>
      </Container>
    </header>
  );
}
