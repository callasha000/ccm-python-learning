import { notFound } from "next/navigation";
import { PythonPlayground } from "@/components/editor/python-playground";
import { ChallengeCard } from "@/components/lesson/challenge-card";
import { CompletionBar } from "@/components/lesson/completion-bar";
import { LessonSection } from "@/components/lesson/lesson-section";
import { ObjectivesCard } from "@/components/lesson/objectives-card";
import { QuizCard } from "@/components/lesson/quiz-card";
import { LessonShell } from "@/components/layout/lesson-shell";
import { getLessonSlugs, getLessons } from "@/lib/lessons/get-lessons";
import { getLessonBySlug } from "@/lib/lessons/get-lesson-by-slug";

type LessonPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getLessonSlugs().map((slug) => ({ slug }));
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  return (
    <main className="flex-1 py-10 sm:py-14">
      <LessonShell lessons={getLessons()} currentLesson={lesson}>
        <div className="space-y-6">
          <header className="rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
              Beginner lesson
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl">{lesson.title}</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted-ink)]">
              {lesson.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm text-[var(--muted-ink)]">
              <span className="rounded-full bg-[var(--paper)] px-3 py-2">
                Try-it focus: {lesson.tryIt.title}
              </span>
              <span className="rounded-full bg-[var(--paper)] px-3 py-2">
                Hint: {lesson.tryIt.hint}
              </span>
            </div>
          </header>

          <ObjectivesCard
            objectives={lesson.objectives}
            difficulty={lesson.difficulty}
            durationMinutes={lesson.durationMinutes}
          />

          {lesson.sections.map((section) => (
            <LessonSection key={section.id} section={section} />
          ))}

          <PythonPlayground
            starterCode={lesson.tryIt.starterCode}
            lessonSlug={lesson.slug}
          />

          {lesson.quiz.questions.map((question) => (
            <QuizCard key={question.id} question={question} lessonSlug={lesson.slug} />
          ))}

          <ChallengeCard challenge={lesson.challenge} lessonSlug={lesson.slug} />
          <CompletionBar lessonSlug={lesson.slug} />
        </div>
      </LessonShell>
    </main>
  );
}
