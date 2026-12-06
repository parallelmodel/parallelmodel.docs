---
title: "03 · Upload and inspect a CSV blob"
sidebar_position: 3
---

## Scenario: upload a labelled dataset

Save this example as `points.csv`. It deliberately has only two numeric features so the browser can send two values to a classifier. It is a workflow illustration, not a meaningful benchmark.

```csv
x1,x2,target
-3,-2,0
-2,-3,0
-2,-1,0
-1,-2,0
-3,-1,0
-1,-3,0
2,3,1
3,2,1
1,2,1
2,1,1
3,1,1
1,3,1
```

Save a second file `documents.csv` for text extraction, decomposition and clustering:

```csv
text,target
football team won match,0
players train for football,0
coach plans next match,0
team scored a goal,0
football league season,0
match fans celebrate,0
software release fixes bug,1
database query performance,1
software team writes code,1
server deploys application,1
code review improves software,1
database stores records,1
```

The SDK inspects the actual file bytes and excludes the selected target from its feature columns. This allows both numeric and text lessons to use the upload endpoint. The sample `points.csv` target is `target`, and the text feature is `text`.

Create `lib/upload.ts`:

```ts
import { inspectDataset } from "@parallelmodel/sdk";
import { client, model, key } from "./shared";
import { field } from "./jobs";

export async function uploadDataset(file: File, target: string) {
  if (!file.name.toLowerCase().endsWith(".csv") || file.size === 0 || file.size > 1_000_000)
    throw new Error("Choose a CSV of 1 byte to 1 MB");
  const schema = inspectDataset(new Uint8Array(await file.arrayBuffer()), file.name,
    { targetColumn: target });
  const uploaded = await client.blobClient.uploadAsync(model, file, key, file.name);
  return { blob: field(uploaded, "id", "blob_id", "blobId", "uploaded_blob_id"),
    features: schema.featureColumns, target: schema.targetColumn, schema };
}
```

The response includes the blob ID, ordered features, target and inspected schema. Use the returned blob ID in the next independent operation. A blob upload is not a dataset-generation job and does not have a job ID. The original file and key must stay associated with the model/region. To read a stored dataset, call `client.blobClient.downloadWithMetadataAsync(model, blobId, key)` and inspect the bytes with `inspectDataset`.

### API test (after installing the endpoint in lesson 14)

```bash
curl -X POST http://localhost:3000/api/upload -F "csv=@points.csv" -F "target=target"
```

For the React version, use the upload controls in lesson 15 and copy the displayed dataset reference into later operations. For missing-value exercises, make a copy of `points.csv` and blank a few feature cells, not the target.
