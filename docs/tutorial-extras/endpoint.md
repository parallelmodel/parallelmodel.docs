---
title: "03 · Expose the pipeline as an HTTP endpoint"
sidebar_position: 3
---

## Scenario B: a separate API consumer

This endpoint accepts multipart form data for both sources, so a service can call it directly without React. The mode determines whether it performs raw training/prediction or a diagnostic transformation run. All secrets remain on the server. Create the following alongside the standalone API routes from Step 1.

Create `app/api/pipeline/route.ts`:

```ts
import { inspectDataset } from "@parallelmodel/sdk";
import { pipeline } from "../../../lib/pipeline";
import { diagnosticPipeline } from "../../../lib/diagnostic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const source = form.get("source"), mode = form.get("mode");
    if ((source !== "upload" && source !== "generate") || (mode !== "baseline" && mode !== "diagnostic"))
      return Response.json({ error: "Choose source and mode" }, { status: 400 });
    let file: File | null = null;
    if (source === "upload") {
      const entry = form.get("csv");
      if (!(entry instanceof File) || !entry.name.toLowerCase().endsWith(".csv") || !entry.size || entry.size > 1_000_000)
        return Response.json({ error: "CSV up to 1 MB required" }, { status: 400 });
      const meta = inspectDataset(new Uint8Array(await entry.arrayBuffer()), entry.name, { targetColumn: "target" });
      if (meta.featureColumns.join(",") !== "x1,x2" || meta.featureColumns.some(c => meta.columnDataTypes[c] !== "numeric"))
        return Response.json({ error: "Use numeric x1,x2,target" }, { status: 400 });
      file = entry;
    }
    if (mode === "diagnostic") return Response.json(await diagnosticPipeline(file));
    const values = [form.get("first"), form.get("second")];
    if (values.some(v => typeof v !== "string" || !v.trim() || !Number.isFinite(Number(v))))
      return Response.json({ error: "Enter two finite numbers" }, { status: 400 });
    return Response.json(await pipeline(file, values.map(Number)));
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Pipeline failed");
    return Response.json({ error: "Pipeline failed; inspect the server terminal" }, { status: 502 });
  }
}
```

### Generated dataset to prediction

```bash
curl -X POST http://localhost:3000/api/pipeline -F "mode=baseline" -F "source=generate" -F "first=2" -F "second=3"
```

### Uploaded CSV to prediction

```bash
curl -X POST http://localhost:3000/api/pipeline -F "mode=baseline" -F "source=upload" -F "csv=@points.csv" -F "first=2" -F "second=3"
```

### Generated or uploaded diagnostic runs

```bash
curl -X POST http://localhost:3000/api/pipeline -F "mode=diagnostic" -F "source=generate"
curl -X POST http://localhost:3000/api/pipeline -F "mode=diagnostic" -F "source=upload" -F "csv=@points.csv"
```

The baseline returns the pipeline run ID, dataset/model blob IDs, ordered features and prediction. The diagnostic route returns status and a step summary, with `evaluationReady` and `acceptsRawInput` false. If a proxy times out, do not automatically retry the whole pipeline; inspect logged run/job IDs. A production asynchronous API should return a durable application run ID immediately and persist callbacks and failures in a database. Do not run long compute in an unprotected serverless route.
