import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 py-6">
      <Container className="flex flex-col gap-2 text-sm text-[var(--muted-ink)] sm:flex-row sm:items-center sm:justify-between">
        <p>Original Python learning notes for beginners.</p>
        <p className="font-mono">Next.js + TypeScript + Tailwind scaffold</p>
      </Container>
    </footer>
  );
}
