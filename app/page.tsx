
import Link from "next/link";
import Container from "@/components/layout/Container";

export default function Home() {
  return (
    <main>
      <Container className="py-12">
        <h1>Research Portfolio</h1>

        <p>AI Engineering & Computational Biology</p>

        <nav aria-label="Main navigation">
          <ul>
            <li>
              <Link href="/research">Research</Link>
            </li>

            <li>
              <Link href="/projects">Projects</Link>
            </li>

            <li>
              <Link href="/experience">Experience</Link>
            </li>

            <li>
              <Link href="/about">About</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </Container>
    </main>
  );
}
