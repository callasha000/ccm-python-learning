import type {
  PlaygroundRunResult,
  PlaygroundStatusListener,
  PlaygroundWorkerMessage,
  PlaygroundWorkerRequest,
  PlaygroundWorkerRunRequest,
} from "./playground-types";

type WorkerFactory = () => Worker;

type PlaygroundClient = {
  runCode(code: string, lessonSlug: string): Promise<PlaygroundRunResult>;
  subscribe(listener: PlaygroundStatusListener): () => void;
  dispose(): void;
};

function createWorker() {
  return new Worker("/pyodide-worker.js", { type: "module" });
}

function createUnavailableClient(): PlaygroundClient {
  return {
    runCode() {
      return Promise.resolve({
        status: "error",
        error: "Python execution is unavailable in this environment.",
      });
    },
    subscribe() {
      return () => {};
    },
    dispose() {},
  };
}

export function createPlaygroundClient(
  workerFactory: WorkerFactory = createWorker,
): PlaygroundClient {
  let worker: Worker;

  try {
    worker = workerFactory();
  } catch (error) {
    if (error instanceof ReferenceError && /Worker is not defined/.test(error.message)) {
      return createUnavailableClient();
    }

    throw error;
  }
  const listeners = new Set<PlaygroundStatusListener>();
  const pending = new Map<string, (result: PlaygroundRunResult) => void>();
  let requestCount = 0;

  const emitStatus = (message: PlaygroundWorkerMessage) => {
    if (message.type !== "status") {
      return;
    }

    listeners.forEach((listener) => listener(message));
  };

  worker.onmessage = (event: MessageEvent<PlaygroundWorkerMessage>) => {
    const message = event.data;

    if (message.type === "status") {
      emitStatus(message);
      return;
    }

    const resolve = pending.get(message.requestId);
    if (!resolve) {
      return;
    }

    pending.delete(message.requestId);

    if (message.type === "result") {
      resolve({ status: "success", output: message.output });
      return;
    }

    resolve({ status: "error", error: message.error });
  };

  worker.onerror = () => {
    pending.forEach((resolve) => {
      resolve({
        status: "error",
        error: "The Python worker stopped responding.",
      });
    });
    pending.clear();
  };

  return {
    runCode(code, lessonSlug) {
      requestCount += 1;
      const message: PlaygroundWorkerRunRequest = {
        type: "run",
        requestId: `run-${requestCount}`,
        code,
        lessonSlug,
      };

      return new Promise((resolve) => {
        pending.set(message.requestId, resolve);
        worker.postMessage(message satisfies PlaygroundWorkerRequest);
      });
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    dispose() {
      pending.clear();
      listeners.clear();
      worker.terminate();
    },
  };
}
