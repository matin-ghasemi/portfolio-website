import Link from "next/link";

export default function Home() {
  return (
    <main>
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
    </main>
  );
}
