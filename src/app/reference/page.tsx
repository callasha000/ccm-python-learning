import { ReferenceBrowser } from "@/components/reference/reference-browser";
import { Container } from "@/components/ui/container";
import { referenceEntries } from "@/content/reference/entries";
import { getLessons } from "@/lib/lessons/get-lessons";

export default function ReferencePage() {
  const lessonTitleBySlug = Object.fromEntries(
    getLessons().map((lesson) => [lesson.slug, lesson.title]),
  );

  return (
    <main className="flex-1 py-10 sm:py-14">
      <Container className="space-y-8">
        <section className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
            Reference
          </p>
          <h1 className="font-display text-4xl sm:text-5xl">Python reference</h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--muted-ink)]">
            Search for syntax, plain-language summaries, and direct links back into the
            lessons that use each idea. Treat it like a quick desk-side index when you need
            a reminder without losing your place.
          </p>
        </section>

        <ReferenceBrowser
          entries={referenceEntries}
          lessonTitleBySlug={lessonTitleBySlug}
        />
      </Container>
    </main>
  );
}
