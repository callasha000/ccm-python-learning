import Link from "next/link";
import { Container } from "@/components/ui/container";

const links = [
  { href: "/lessons/python-intro", label: "Lessons" },
  { href: "/reference", label: "Reference" },
  { href: "/dashboard", label: "Dashboard" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 bg-[rgba(246,240,223,0.85)] backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-5">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--accent-deep)] font-mono text-sm font-semibold text-[var(--paper)]">
            py
          </span>
          <span>
            <span className="block font-display text-2xl leading-none">Python Field Notes</span>
            <span className="block pt-1 text-sm text-[var(--muted-ink)]">
              Learn, try, remember
            </span>
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden gap-6 text-sm font-medium text-[var(--muted-ink)] md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-[var(--accent-deep)]">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
