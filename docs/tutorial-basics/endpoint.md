---
title: "14 · Build the standalone HTTP API"
sidebar_position: 14
---

## Scenario B: integrate from another application

The React interface and external API consumers call the same server-side SDK functions. Create two route handlers: multipart CSV upload and one JSON route for individual job operations. Each `operation` is allowlisted; clients never choose arbitrary SDK method names or send secrets. The sample is a local demo; ID validation is not resource authorization.

Create `app/api/upload/route.ts`:

```ts
import { uploadDataset } from "../../../lib/upload";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("csv"), target = form.get("target");
    if (!(file instanceof File) || typeof target !== "string" || !target.trim())
      return Response.json({ error: "CSV and target required" }, { status: 400 });
    return Response.json(await uploadDataset(file, target.trim()));
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Upload failed");
    return Response.json({ error: "Upload or inspection failed" }, { status: 400 });
  }
}
```
Create `app/api/steps/route.ts`:

```ts
import { generateDataset } from "../../../lib/dataset";
import { select } from "../../../lib/selection";
import { predict } from "../../../lib/prediction";
import { trainModel, clusterText, trainingApis } from "../../../lib/training";
import { transformApis } from "../../../lib/transform-common";
import { client } from "../../../lib/shared";
import { extractFile } from "../../../lib/jobs";
import { impute } from "../../../lib/impute";
import { preprocessing } from "../../../lib/preprocessing";
import { feature_extraction } from "../../../lib/feature-extraction";
import { decomposition } from "../../../lib/decomposition";
import { random_projection } from "../../../lib/random-projection";
import { feature_selection } from "../../../lib/feature-selection";

export const runtime = "nodejs";
class Invalid extends Error {}
function string(value: unknown, field: string) {
  if (typeof value !== "string" || !value.trim()) throw new Invalid(`Missing ${field}`);
  return value.trim();
}
function id(value: unknown, field: string) {
  const v = string(value, field);
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v))
    throw new Invalid(`Invalid UUID: ${field}`);
  return v;
}
function features(value: unknown) {
  if (!Array.isArray(value) || !value.length || value.length > 1000 ||
      !value.every(v => typeof v === "string" && v.trim()) || new Set(value).size !== value.length)
    throw new Invalid("Provide unique ordered features");
  return value as string[];
}
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Invalid("JSON object required");
    const b = body as Record<string, unknown>;
    const blob = () => id(b.blob, "blob"), cols = () => features(b.features), target = () => string(b.target, "target");
    const train = () => id(b.train, "train"), test = () => id(b.test, "test");
    const text = () => string(b.textColumn, "textColumn");
    switch (b.operation) {
      case "generate": return Response.json(await generateDataset());
      case "split": {
        if (b.stratify !== undefined && typeof b.stratify !== "boolean")
          throw new Invalid("stratify must be boolean");
        return Response.json(await select(blob(), cols(), target(), b.stratify !== false));
      }
      case "impute": return Response.json(await impute(blob(), cols(), target()));
      case "preprocessing": return Response.json(await preprocessing(blob(), cols(), target()));
      case "feature-extraction": return Response.json(await feature_extraction(blob(), text()));
      case "decomposition": return Response.json(await decomposition(blob(), text()));
      case "random-projection": return Response.json(await random_projection(blob(), cols(), target()));
      case "feature-selection": return Response.json(await feature_selection(blob(), cols(), target()));

      case "train": return Response.json(await trainModel(string(b.algorithm, "algorithm"), train(), test(), cols(), target()));
      case "cluster": return Response.json(await clusterText(train(), test(), text()));
      case "predict": {
        const row = b.row;
        if (!Array.isArray(row) || !row.every(v => typeof v === "number" && Number.isFinite(v)))
          throw new Invalid("row must contain finite numbers");
        return Response.json(await predict(id(b.modelBlobId, "modelBlobId"), cols(), row));
      }
      case "extract": {
        const module = string(b.module, "module");
        const apis = { ...transformApis, ...trainingApis, cluster: client.clusterClient,
          split: client.modelSelectionClient, generate: client.datasetClient };
        if (!Object.hasOwn(apis, module)) throw new Invalid("Unknown job module");
        const api = apis[module as keyof typeof apis];
        return Response.json({ blob: await extractFile(api, id(b.jobId, "jobId"), string(b.filename, "filename")) });
      }
      default: throw new Invalid("Unknown operation");
    }
  } catch (error) {
    if (error instanceof Invalid) return Response.json({ error: error.message }, { status: 400 });
    console.error(error instanceof Error ? error.message : "Operation failed");
    return Response.json({ error: "Operation failed; inspect the server terminal" }, { status: 502 });
  }
}
```

## Endpoint contract

| Method and route | Request | Response |
| --- | --- | --- |
| POST `/api/upload` | multipart `csv`, `target` | blob and inspected schema |
| POST `/api/steps` | `operation: generate` | generated blob and schema |
| POST `/api/steps` | `operation: split`, blob, features, target | train/test blob IDs |
| POST `/api/steps` | transformation operation, blob, columns | job ID and manifest |
| POST `/api/steps` | `operation: extract`, module, jobId, filename | extracted blob ID |
| POST `/api/steps` | `operation: train`, algorithm, train, test, features, target | model blob and manifest |
| POST `/api/steps` | `operation: cluster`, train, test, textColumn | clustering manifest |
| POST `/api/steps` | `operation: predict`, modelBlobId, features, row | service inference response |

Use the examples in the individual lessons; replace placeholder IDs with actual UUIDs. For extraction, for example:

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"extract","module":"impute","jobId":"JOB-UUID","filename":"imputed.csv"}'
```

Use module `feature-extraction` or `decomposition` for those operations, and the trainer name (e.g. `tree`) for training. Use a unique basename copied from the manifest. This endpoint runs until the operation completes; a 502 is not proof of remote failure. Query the job ID through the SDK before retrying. For production, separate submission/status/result routes and use a durable queue, persistent per-user artifacts and an idempotency key. Do not expose a shared service account to anonymous callers.
