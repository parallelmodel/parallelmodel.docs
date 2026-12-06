---
title: "11 · SelectKBest: feature selection"
sidebar_position: 11
---

## Scenario: SelectKBest

Select one of two numeric features using a classification score. Selection is supervised and needs the target. Inspect the selected columns; do not assume that the first original column was selected. A production selector must be fitted on training data only.

Each call accepts one input blob and writes one output archive. You can run it on an uploaded/generated dataset or one compatible partition. The first key after compute size reads the input, the second protects the output.

Create `lib/feature-selection.ts`:

```ts
import type { SelectKBestJobSendRequestModel } from "@parallelmodel/sdk";
import { client, model, size, key } from "./shared";
import { finish } from "./jobs";
import { evaluation, name } from "./transform-common";

export function feature_selectionRequest(blob: string, features: string[], target: string, outputName = name("feature-selection")): SelectKBestJobSendRequestModel {
  return { input: { input_blob_id: blob, file_format: "csv", data_type: "numeric", feature_columns: features,
    algorithm_type: "SelectKBest", algorithm_params: { score_func: "f_classif", k: 1 },
    evaluation: { ...evaluation(), stratify: true }, generate_graphs: false, target_column: target },
    output: { name: outputName, tags: ["tutorial", "feature-selection"] }, request_timeout_seconds: 300 };
}

export async function feature_selection(blob: string, features: string[], target: string) {
  const api = client.featureSelectionClient;
  return finish(api, await api.sendAsync(model, feature_selectionRequest(blob, features, target), size, key, key));
}
```

## Inspect and extract

The response gives `jobId`, `files` and the result manifest. Select an actual filename from `files` and use the extraction endpoint shown in lesson 14. Inspect the new blob before choosing it for another operation. Preserve feature order, target and units explicitly.

## Call the API independently

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"feature-selection","blob":"YOUR-INPUT-BLOB","features":["x1","x2"],"target":"target"}'
```

In the React workbench, choose this operation, enter the input blob ID and relevant column names, then inspect the manifest and extract the required artifact.
