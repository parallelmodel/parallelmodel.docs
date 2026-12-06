---
title: "10 · GaussianRandomProjection: random projection"
sidebar_position: 10
---

## Scenario: GaussianRandomProjection

Project numeric features into a lower-dimensional space. Set one component for the two-column sample. Output names may change. This request has no target-column property; inspect the actual result and do not assume labels are preserved.

Each call accepts one input blob and writes one output archive. You can run it on an uploaded/generated dataset or one compatible partition. The first key after compute size reads the input, the second protects the output.

Create `lib/random-projection.ts`:

```ts
import type { GaussianRandomProjectionJobSendRequestModel } from "@parallelmodel/sdk";
import { client, model, size, key } from "./shared";
import { finish } from "./jobs";
import { evaluation, name } from "./transform-common";

export function random_projectionRequest(blob: string, features: string[], target: string, outputName = name("random-projection")): GaussianRandomProjectionJobSendRequestModel {
  return { input: { input_blob_id: blob, classifier_type: "GaussianRandomProjection",
    classifier_params: { n_components: 1, eps: 0.1, compute_inverse_components: false, random_state: 42 },
    data_type: "numeric", feature_columns: features, file_format: "csv", evaluation: evaluation(), generate_graphs: false },
    output: { name: outputName, tags: ["tutorial", "random-projection"] }, request_timeout_seconds: 300 };
}

export async function random_projection(blob: string, features: string[], target: string) {
  const api = client.randomProjectionClient;
  return finish(api, await api.sendAsync(model, random_projectionRequest(blob, features, target), size, key, key));
}
```

## Inspect and extract

The response gives `jobId`, `files` and the result manifest. Select an actual filename from `files` and use the extraction endpoint shown in lesson 14. Inspect the new blob before choosing it for another operation. Preserve feature order, target and units explicitly.

## Call the API independently

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"random-projection","blob":"YOUR-INPUT-BLOB","features":["x1","x2"],"target":"target"}'
```

In the React workbench, choose this operation, enter the input blob ID and relevant column names, then inspect the manifest and extract the required artifact.
