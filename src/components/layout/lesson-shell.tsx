import type { ReactNode } from "react";
import type { Lesson } from "@/content/schema";
import { Container } from "@/components/ui/container";
import { LessonSidebar } from "./lesson-sidebar";

type LessonShellProps = {
  lessons: Lesson[];
  currentLesson: Lesson;
  children: ReactNode;
};

export function LessonShell({ lessons, currentLesson, children }: LessonShellProps) {
  return (
    <Container className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
      <div className="lg:sticky lg:top-24">
        <LessonSidebar lessons={lessons} currentSlug={currentLesson.slug} />
      </div>
      <div>{children}</div>
    </Container>
  );
}
