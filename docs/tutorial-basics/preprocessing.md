---
title: "07 · StandardScaler: preprocessing"
sidebar_position: 7
---

## Scenario: StandardScaler

Scale numeric features using StandardScaler. The SDK pipeline defaults to `transformed.csv`. Values are now in scaled units, so prediction with a raw row requires replaying the fitted training scaler. Do not scale targets.

Each call accepts one input blob and writes one output archive. You can run it on an uploaded/generated dataset or one compatible partition. The first key after compute size reads the input, the second protects the output.

Create `lib/preprocessing.ts`:

```ts
import type { StandardScalerJobSendRequestModel } from "@parallelmodel/sdk";
import { client, model, size, key } from "./shared";
import { finish } from "./jobs";
import { evaluation, name } from "./transform-common";

export function preprocessingRequest(blob: string, features: string[], target: string, outputName = name("preprocessing")): StandardScalerJobSendRequestModel {
  return { input: { input_blob_id: blob, preprocessor_type: "StandardScaler", preprocessor_params: {},
    feature_columns: features, target_column: target, file_format: "csv",
    keep_other_columns: true, generate_graphs: false },
    output: { name: outputName, tags: ["tutorial", "preprocessing"] }, request_timeout_seconds: 300 };
}

export async function preprocessing(blob: string, features: string[], target: string) {
  const api = client.preprocessingClient;
  return finish(api, await api.sendAsync(model, preprocessingRequest(blob, features, target), size, key, key));
}
```

## Inspect and extract

The response gives `jobId`, `files` and the result manifest. Select an actual filename from `files` and use the extraction endpoint shown in lesson 14. Inspect the new blob before choosing it for another operation. Preserve feature order, target and units explicitly.

## Call the API independently

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"preprocessing","blob":"YOUR-INPUT-BLOB","features":["x1","x2"],"target":"target"}'
```

In the React workbench, choose this operation, enter the input blob ID and relevant column names, then inspect the manifest and extract the required artifact.
