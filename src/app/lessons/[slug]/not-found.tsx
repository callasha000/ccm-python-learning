import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function LessonNotFound() {
  return (
    <main className="flex-1 py-16">
      <Container className="space-y-4 rounded-[2rem] border border-black/10 bg-white/80 p-8 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
          Lesson missing
        </p>
        <h1 className="font-display text-4xl">That lesson could not be found.</h1>
        <p className="max-w-2xl leading-7 text-[var(--muted-ink)]">
          Pick another lesson from the catalog or return to the home page to restart the
          guided path.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/lessons/python-intro"
            className="rounded-full bg-[var(--accent-deep)] px-5 py-3 font-semibold text-[var(--paper)]"
          >
            Go to the first lesson
          </Link>
          <Link
            href="/"
            className="rounded-full border border-[var(--accent-deep)]/20 bg-white px-5 py-3 font-semibold text-[var(--accent-deep)]"
          >
            Back home
          </Link>
        </div>
      </Container>
    </main>
  );
}
