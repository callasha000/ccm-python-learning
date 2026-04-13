type OutputEntry = {
  id: string;
  kind: "success" | "error";
  text: string;
};

type OutputPanelProps = {
  entries: OutputEntry[];
};

export function OutputPanel({ entries }: OutputPanelProps) {
  return (
    <section className="rounded-[1.5rem] border border-black/10 bg-[var(--ink)] px-5 py-4 text-[var(--paper)]">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--paper-deep)]">
        Output
      </p>
      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--paper-deep)]">
          Run the code to see what Python prints.
        </p>
      ) : (
        <div className="mt-3 space-y-3">
          {entries.map((entry) => (
            <pre
              key={entry.id}
              className={
                entry.kind === "error"
                  ? "overflow-x-auto rounded-2xl bg-[#531b1b] px-4 py-3 text-sm text-[#ffd3d3]"
                  : "overflow-x-auto rounded-2xl bg-white/6 px-4 py-3 text-sm text-[var(--paper)]"
              }
            >
              <code>{entry.text}</code>
            </pre>
          ))}
        </div>
      )}
    </section>
  );
}
