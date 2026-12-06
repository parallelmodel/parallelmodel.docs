---
title: "06 · SimpleImputer: impute"
sidebar_position: 6
---

## Scenario: SimpleImputer

Replace missing numeric values using a mean fitted on the supplied data. Use the copy of `points.csv` with missing features, or a single partition. Preserve the target. The SDK pipeline defaults to extracting `imputed.csv`. Do not independently fit on train and test for a valid evaluation.

Each call accepts one input blob and writes one output archive. You can run it on an uploaded/generated dataset or one compatible partition. The first key after compute size reads the input, the second protects the output.

## Shared transformation utilities

Create `lib/transform-common.ts`:

```ts
import { client } from "./shared";
import type { JobApi } from "./jobs";
export const evaluation = () => ({ test_size: 0.2, random_state: 42, shuffle: true });
export const name = (module: string) => `${module}-${crypto.randomUUID()}.zip`;
export const transformApis: Record<string, JobApi> = {
  impute: client.imputeClient, preprocessing: client.preprocessingClient,
  "feature-extraction": client.featureExtractionClient, decomposition: client.decompositionClient,
  "random-projection": client.randomProjectionClient, "feature-selection": client.featureSelectionClient
};
```

Create `lib/impute.ts`:

```ts
import type { SimpleImputerJobSendRequestModel } from "@parallelmodel/sdk";
import { client, model, size, key } from "./shared";
import { finish } from "./jobs";
import { evaluation, name } from "./transform-common";

export function imputeRequest(blob: string, features: string[], target: string, outputName = name("impute")): SimpleImputerJobSendRequestModel {
  return { input: { input_blob_id: blob, classifier_type: "SimpleImputer",
    classifier_params: { strategy: "mean", add_indicator: false, keep_empty_features: true },
    data_type: "numeric", feature_columns: features, file_format: "csv",
    missing_tokens: ["", "NA", "NaN", "nan", "null", "?"], target_column: target,
    keep_other_columns: true, evaluation: evaluation(), generate_graphs: false },
    output: { name: outputName, tags: ["tutorial", "impute"] }, request_timeout_seconds: 300 };
}

export async function impute(blob: string, features: string[], target: string) {
  const api = client.imputeClient;
  return finish(api, await api.sendAsync(model, imputeRequest(blob, features, target), size, key, key));
}
```

## Inspect and extract

The response gives `jobId`, `files` and the result manifest. Select an actual filename from `files` and use the extraction endpoint shown in lesson 14. Inspect the new blob before choosing it for another operation. Preserve feature order, target and units explicitly.

## Call the API independently

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"impute","blob":"YOUR-INPUT-BLOB","features":["x1","x2"],"target":"target"}'
```

In the React workbench, choose this operation, enter the input blob ID and relevant column names, then inspect the manifest and extract the required artifact.
