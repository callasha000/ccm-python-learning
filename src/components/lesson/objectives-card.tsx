type ObjectivesCardProps = {
  objectives: string[];
  difficulty: string;
  durationMinutes: number;
};

export function ObjectivesCard({
  objectives,
  difficulty,
  durationMinutes,
}: ObjectivesCardProps) {
  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-[linear-gradient(135deg,rgba(254,249,235,0.98),rgba(227,244,240,0.94))] p-6 shadow-[0_18px_45px_rgba(39,74,68,0.1)]">
      <div className="flex flex-wrap gap-3 text-sm font-medium text-[var(--muted-ink)]">
        <span className="rounded-full bg-white/70 px-3 py-1">{difficulty}</span>
        <span className="rounded-full bg-white/70 px-3 py-1">{durationMinutes} min</span>
      </div>
      <h2 className="mt-4 font-display text-3xl">What you will practice</h2>
      <ul className="mt-4 space-y-3 text-[var(--muted-ink)]">
        {objectives.map((objective) => (
          <li key={objective} className="rounded-2xl bg-white/75 px-4 py-3">
            {objective}
          </li>
        ))}
      </ul>
    </section>
  );
}
