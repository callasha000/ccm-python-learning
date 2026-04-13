const PYODIDE_VERSION = "0.29.0";
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodideReadyPromise;

async function getPyodide(requestId) {
  if (!pyodideReadyPromise) {
    self.postMessage({
      type: "status",
      requestId,
      status: "loading",
    });

    pyodideReadyPromise = import(`${PYODIDE_INDEX_URL}pyodide.mjs`).then(
      ({ loadPyodide }) => loadPyodide({ indexURL: PYODIDE_INDEX_URL }),
    );
  }

  return pyodideReadyPromise;
}

self.onmessage = async (event) => {
  const message = event.data;
  if (message?.type !== "run") {
    return;
  }

  const output = [];

  try {
    const pyodide = await getPyodide(message.requestId);
    pyodide.setStdout({
      batched: (value) => output.push(value),
    });
    pyodide.setStderr({
      batched: (value) => output.push(value),
    });

    self.postMessage({
      type: "status",
      requestId: message.requestId,
      status: "running",
    });

    await pyodide.runPythonAsync(message.code);

    self.postMessage({
      type: "result",
      requestId: message.requestId,
      output: output.join("\n").trim(),
    });
  } catch (error) {
    const errorText = error instanceof Error ? error.message : String(error);
    const combined = [...output, errorText].filter(Boolean).join("\n").trim();

    self.postMessage({
      type: "error",
      requestId: message.requestId,
      error: combined || "Python execution failed.",
    });
  }
};
