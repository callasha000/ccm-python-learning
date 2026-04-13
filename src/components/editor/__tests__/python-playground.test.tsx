import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, vi } from "vitest";
import { PythonPlayground } from "../python-playground";
import type { PlaygroundWorkerRunRequest } from "@/lib/python/playground-types";

class FakeWorker {
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;

  postMessage(message: PlaygroundWorkerRunRequest) {
    queueMicrotask(() => {
      this.onmessage?.({
        data: {
          type: "status",
          requestId: message.requestId,
          status: "loading",
        },
      } as MessageEvent);

      this.onmessage?.({
        data: {
          type: "status",
          requestId: message.requestId,
          status: "running",
        },
      } as MessageEvent);

      this.onmessage?.({
        data: {
          type: "result",
          requestId: message.requestId,
          output: "hello",
        },
      } as MessageEvent);
    });
  }

  terminate() {}
}

beforeEach(() => {
  vi.stubGlobal("Worker", FakeWorker as unknown as typeof Worker);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test("runs starter code and shows output", async () => {
  render(<PythonPlayground starterCode={'print("hello")'} lessonSlug="python-intro" />);

  await userEvent.click(screen.getByRole("button", { name: /run code/i }));

  expect(await screen.findByText("hello")).toBeInTheDocument();
});
