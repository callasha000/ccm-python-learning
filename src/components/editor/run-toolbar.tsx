import type { PlaygroundStatus } from "@/lib/python/playground-types";

type RunToolbarProps = {
  status: PlaygroundStatus;
  onRun: () => void;
  onReset: () => void;
};

function getRunLabel(status: PlaygroundStatus) {
  if (status === "loading") {
    return "Loading Pyodide...";
  }

  if (status === "running") {
    return "Running...";
  }

  return "Run code";
}

export function RunToolbar({ status, onRun, onReset }: RunToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={onRun}
        disabled={status === "loading" || status === "running"}
        className="rounded-full bg-[var(--accent-deep)] px-5 py-3 font-semibold text-[var(--paper)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {getRunLabel(status)}
      </button>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full border border-[var(--accent-deep)]/20 bg-white px-5 py-3 font-semibold text-[var(--accent-deep)]"
      >
        Reset
      </button>
    </div>
  );
}
