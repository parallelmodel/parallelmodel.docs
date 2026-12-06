---
title: "08 · CountVectorizer: feature extraction"
sidebar_position: 8
---

## Scenario: CountVectorizer

Use `documents.csv`, not numeric points. CountVectorizer builds a vocabulary of word counts from the `text` column. Empty text can lead to empty-vocabulary errors. Output columns depend on the learned vocabulary; inspect the manifest and resulting schema before using it downstream.

Each call accepts one input blob and writes one output archive. You can run it on an uploaded/generated dataset or one compatible partition. The first key after compute size reads the input, the second protects the output.

Create `lib/feature-extraction.ts`:

```ts
import type { CountVectorizerJobSendRequestModel } from "@parallelmodel/sdk";
import { client, model, size, key } from "./shared";
import { finish } from "./jobs";
import { evaluation, name } from "./transform-common";

export function feature_extractionRequest(blob: string, textColumn: string, outputName = name("feature-extraction")): CountVectorizerJobSendRequestModel {
  return { input: { input_blob_id: blob, classifier_type: "CountVectorizer",
    classifier_params: { ngram_range: [1, 1], min_df: 1, lowercase: true },
    text_column: textColumn, file_format: "csv", evaluation: evaluation(), generate_graphs: false },
    output: { name: outputName, tags: ["tutorial", "feature-extraction"] }, request_timeout_seconds: 300 };
}

export async function feature_extraction(blob: string, textColumn: string) {
  const api = client.featureExtractionClient;
  return finish(api, await api.sendAsync(model, feature_extractionRequest(blob, textColumn), size, key, key));
}
```

## Inspect and extract

The response gives `jobId`, `files` and the result manifest. Select an actual filename from `files` and use the extraction endpoint shown in lesson 14. Inspect the new blob before choosing it for another operation. Preserve feature order, target and units explicitly.

## Call the API independently

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"feature-extraction","blob":"YOUR-INPUT-BLOB","textColumn":"text"}'
```

In the React workbench, choose this operation, enter the input blob ID and relevant column names, then inspect the manifest and extract the required artifact.
