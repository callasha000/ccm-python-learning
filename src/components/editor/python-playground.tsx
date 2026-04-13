"use client";

import { useEffect, useRef, useState } from "react";
import { createPlaygroundClient } from "@/lib/python/playground-client";
import type {
  PlaygroundRunResult,
  PlaygroundStatus,
} from "@/lib/python/playground-types";
import { OutputPanel } from "./output-panel";
import { RunToolbar } from "./run-toolbar";

type PythonPlaygroundProps = {
  starterCode: string;
  lessonSlug: string;
};

type OutputEntry = {
  id: string;
  kind: "success" | "error";
  text: string;
};

export function PythonPlayground({
  starterCode,
  lessonSlug,
}: PythonPlaygroundProps) {
  const clientRef = useRef<ReturnType<typeof createPlaygroundClient> | null>(null);
  const [code, setCode] = useState(starterCode);
  const [status, setStatus] = useState<PlaygroundStatus>("idle");
  const [entries, setEntries] = useState<OutputEntry[]>([]);
  const [runCount, setRunCount] = useState(0);

  useEffect(() => {
    const client = createPlaygroundClient();
    clientRef.current = client;

    const unsubscribe = client.subscribe((message) => {
      setStatus(message.status);
    });

    return () => {
      unsubscribe();
      client.dispose();
      clientRef.current = null;
    };
  }, []);

  const appendResult = (result: PlaygroundRunResult) => {
    setRunCount((current) => current + 1);
    setEntries((current) => [
      ...current,
      {
        id: `result-${runCount + 1}`,
        kind: result.status === "success" ? "success" : "error",
        text:
          result.status === "success"
            ? result.output || "(no output)"
            : result.error,
      },
    ]);
  };

  const handleRun = async () => {
    if (!clientRef.current) {
      return;
    }

    const result = await clientRef.current.runCode(code, lessonSlug);
    appendResult(result);
    setStatus("ready");
  };

  const handleReset = () => {
    setCode(starterCode);
    setEntries([]);
    setRunCount(0);
    setStatus("idle");
  };

  return (
    <section className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white/80 p-6 shadow-[0_18px_45px_rgba(71,61,36,0.08)]">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--accent-deep)]">
          Try it
        </p>
        <h2 className="font-display text-3xl">Run the lesson code</h2>
      </div>

      <textarea
        aria-label="Python code editor"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        spellCheck={false}
        className="min-h-64 w-full rounded-[1.5rem] border border-black/10 bg-[var(--ink)] p-4 font-mono text-sm leading-6 text-[var(--paper)]"
      />

      <RunToolbar status={status} onRun={handleRun} onReset={handleReset} />
      <OutputPanel entries={entries} />
    </section>
  );
}
