/** Monochrome LinkedIn brand mark shared by profile and resource links. */
export default function LinkedInIcon() {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", "aria-hidden": true as const, focusable: "false" as const };
  return <svg {...common} fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.3c0-1.2-.4-2-1.5-2-1.3 0-1.9.9-1.9 2V19h-3V9h2.9v1.4A3.5 3.5 0 0 1 15.6 9c2.3 0 3.4 1.5 3.4 4.1V19Z" /></svg>;
}
