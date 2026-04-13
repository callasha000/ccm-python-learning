import { createPlaygroundClient } from "../playground-client";
import type { PlaygroundWorkerRunRequest } from "../playground-types";

class FakeWorker {
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;
  messages: PlaygroundWorkerRunRequest[] = [];

  postMessage(message: PlaygroundWorkerRunRequest) {
    this.messages.push(message);

    queueMicrotask(() => {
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

test("resolves worker output when code runs", async () => {
  const worker = new FakeWorker();
  const client = createPlaygroundClient(() => worker as unknown as Worker);

  await expect(client.runCode('print("hello")', "python-intro")).resolves.toEqual({
    status: "success",
    output: "hello",
  });
  expect(worker.messages).toHaveLength(1);
  expect(worker.messages[0]).toMatchObject({
    type: "run",
    code: 'print("hello")',
    lessonSlug: "python-intro",
  });
});
