---
title: "02 · Submit, poll, inspect and extract jobs"
sidebar_position: 2
---

Remote operations return before computation finishes. Standalone jobs therefore have an explicit lifecycle. Call `sendAsync` once, keep the ID, poll `statusAsync`, obtain the result manifest, and extract required files into separate blobs. A successful HTTP submission is not successful training.

| Operation | Arguments after model ID | Purpose |
| --- | --- | --- |
| `statusAsync` | job ID, compute size | Check remote state |
| `logAsync` | job ID, compute size | Retrieve logs |
| `resultAsync` | job ID, compute size, archive key | Read result and artifact manifest |
| `extractAsync` | job ID, exact file path, compute size, read key, write key | Save one file as a new blob |
| `cancelAsync` | job ID, compute size | Ask the service to cancel a job |

Create `lib/jobs.ts`:

```ts
// Some operations return the worker payload inside response or data.
export function payload(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    throw new Error("Expected a ParallelModel response object");
  const body = value as Record<string, unknown>;
  if (body.ok === false || Number(body.status_code ?? body.statusCode) >= 400)
    throw new Error("ParallelModel reported a failed operation");
  const inner = body.response ?? body.data;
  return inner && typeof inner === "object" && !Array.isArray(inner) ? payload(inner) : body;
}

export function field(value: unknown, ...names: string[]): string {
  const body = payload(value);
  for (const name of names) {
    const result = body[name];
    if (typeof result === "string" && result.trim()) return result;
  }
  throw new Error(`Missing ${names[0]} in the response`);
}

export async function waitForJob(sent: unknown, status: (id: string) => Promise<unknown>) {
  const id = field(sent, "job_id", "jobId");
  console.info("Submitted job", id);
  const deadline = Date.now() + 15 * 60_000;
  while (Date.now() < deadline) {
    const state = field(await status(id), "status").toLowerCase();
    if (["succeeded", "success", "completed"].includes(state)) return id;
    if (/fail|error|cancel|dead[-_ ]?letter/.test(state))
      throw new Error(`Job ${id} ended with status ${state}`);
    await new Promise(resolve => setTimeout(resolve, 10_000));
  }
  throw new Error(`Timed out waiting for job ${id}`);
}

// The manifest may be nested in a response envelope or a result object.
export function manifest(result: unknown): string[] {
  payload(result); // Check the API envelope first.
  const paths = new Set<string>();
  function visit(value: unknown) {
    if (Array.isArray(value)) { value.forEach(visit); return; }
    if (!value || typeof value !== "object") return;
    for (const [key, entry] of Object.entries(value)) {
      if (["artifact_files", "artifactfiles"].includes(key.toLowerCase())) {
        if (!Array.isArray(entry) || !entry.every(v => typeof v === "string" && v.trim()))
          throw new Error("Invalid artifact manifest");
        entry.forEach(v => paths.add(v));
      } else visit(entry);
    }
  }
  visit(result);
  if (!paths.size) throw new Error("Missing artifact manifest");
  return [...paths];
}

export async function artifact(result: unknown, filename: string,
                               extract: (path: string) => Promise<unknown>) {
  const matches = manifest(result).filter(path => path.split(/[\\/]/).pop() === filename);
  if (matches.length !== 1) throw new Error(`Expected one ${filename} in artifact_files`);
  const saved = payload(await extract(matches[0]));
  if (Number(saved.upload_status_code) >= 400) throw new Error(`Could not extract ${filename}`);
  return field(saved, "uploaded_blob_id", "uploadedBlobId");
}

// A structural interface allows both typed and untyped job clients.
export type JobApi = {
  statusAsync(model: string, job: string, size: string): Promise<unknown>;
  resultAsync(model: string, job: string, size: string, key: string): Promise<unknown>;
  extractAsync(model: string, job: string, path: string, size: string,
    readKey: string, writeKey: string): Promise<unknown>;
  logAsync(model: string, job: string, size: string): Promise<unknown>;
};

import { model, size, key } from "./shared";
export async function finish(api: JobApi, sent: unknown) {
  const jobId = await waitForJob(sent, id => api.statusAsync(model, id, size));
  const result = await api.resultAsync(model, jobId, size, key);
  const files = manifest(result);
  return { jobId, files, result: payload(result) };
}
export async function extractFile(api: JobApi, jobId: string, filename: string) {
  const result = await api.resultAsync(model, jobId, size, key);
  return artifact(result, filename,
    path => api.extractAsync(model, jobId, path, size, key, key));
}
```

The `finish` helper waits for up to 15 minutes and returns the actual manifest. It does not assume a filename for algorithms whose output differs. `extractFile` takes a unique basename and resolves the full path from the manifest. If two files share a basename, stop and choose the exact path yourself. Never guess an output blob ID.

For a long-running or multi-user deployment, return a 202 with a durable application run ID, perform polling in a worker and expose a status endpoint. The following local lessons wait within the HTTP request for ease of learning. A browser disconnect or local timeout does not prove the remote job has cancelled. Inspect its recorded ID before resubmitting.
