---
title: "04 · Generate a dataset using a standalone job"
sidebar_position: 4
---

Generation is an alternative to uploading a CSV. The SDK sends a `make_classification` request and the worker creates an archive. Poll the dataset job and extract `dataset.csv`. Read the feature and target names from the worker metadata instead of assuming they match `points.csv`.

| Generator parameter | Value |
| --- | --- |
| `n_samples` | 200 |
| `n_features`, `n_informative` | 2, 2 |
| `n_redundant` | 0 |
| `n_classes` | 2 |
| `n_clusters_per_class` | 1 |
| `random_state` | 42 |

Create `lib/dataset.ts`:

```ts
import { client, generator, key, model, size } from "./shared";
import { artifact, payload, waitForJob } from "./jobs";
import { uploadDataset } from "./upload";

export async function generateDataset() {
  const api = client.datasetClient;
  const sent = await api.sendAsync(model, {
    input: generator, output: { name: `dataset-${crypto.randomUUID()}.zip`,
      record_type: "Generic", access_tier: "Hot", tags: ["tutorial"] },
    request_timeout_seconds: 300
  }, size, key);
  const id = await waitForJob(sent, job => api.statusAsync(model, job, size));
  const result = await api.resultAsync(model, id, size, key);
  const stats = payload(payload(result).stats);
  const features = stats.feature_columns;
  const targets = stats.target_columns;
  if (!Array.isArray(features) || features.length !== 2 ||
      !features.every((v): v is string => typeof v === "string") ||
      !Array.isArray(targets) || targets.length !== 1 || typeof targets[0] !== "string")
    throw new Error("Expected two generated features and one target");
  const blob = await artifact(result, "dataset.csv",
    path => api.extractAsync(model, id, path, size, key, key));
  return { blob, features, target: targets[0] as string };
}

export async function dataset(file: File | null) {
  if (!file) return generateDataset();
  const data = await uploadDataset(file, "target");
  if (data.features.join(",") !== "x1,x2" ||
      data.features.some(c => data.schema.columnDataTypes[c] !== "numeric"))
    throw new Error("Expected numeric x1,x2,target");
  return { blob: data.blob, features: data.features, target: data.target };
}
```

`sendAsync` receives only the output key (no input blob is needed); `resultAsync` uses that archive key. Extraction returns a new CSV blob under the output key. With 200 rows, the later 80/20 split should yield 160/40 rows. To use a different generator, check the dataset request contract and read the result metadata. For regression algorithms, generate a regression dataset rather than using class labels.

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"generate"}'
```
