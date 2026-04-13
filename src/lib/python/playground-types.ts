export type PlaygroundStatus = "idle" | "loading" | "running" | "ready";

export type PlaygroundWorkerRunRequest = {
  type: "run";
  requestId: string;
  code: string;
  lessonSlug: string;
};

export type PlaygroundWorkerStatusMessage = {
  type: "status";
  requestId: string;
  status: Exclude<PlaygroundStatus, "idle">;
};

export type PlaygroundWorkerResultMessage = {
  type: "result";
  requestId: string;
  output: string;
};

export type PlaygroundWorkerErrorMessage = {
  type: "error";
  requestId: string;
  error: string;
};

export type PlaygroundWorkerRequest = PlaygroundWorkerRunRequest;

export type PlaygroundWorkerMessage =
  | PlaygroundWorkerStatusMessage
  | PlaygroundWorkerResultMessage
  | PlaygroundWorkerErrorMessage;

export type PlaygroundRunResult =
  | { status: "success"; output: string }
  | { status: "error"; error: string };

export type PlaygroundStatusListener = (message: PlaygroundWorkerStatusMessage) => void;
