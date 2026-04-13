import { ProgressSummary } from "@/components/dashboard/progress-summary";
import { Container } from "@/components/ui/container";
import { getLessons } from "@/lib/lessons/get-lessons";

export default function DashboardPage() {
  const lessons = getLessons();

  return (
    <main className="flex-1 py-10 sm:py-14">
      <Container className="space-y-8">
        <section className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
            Progress
          </p>
          <h1 className="font-display text-4xl sm:text-5xl">Your practice dashboard</h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--muted-ink)]">
            See what you have finished, what still needs a quick review, and which lesson
            should come next. Progress stays local to this browser, so the dashboard is a
            private study companion instead of an account system.
          </p>
        </section>

        <ProgressSummary lessons={lessons} />
      </Container>
    </main>
  );
}
