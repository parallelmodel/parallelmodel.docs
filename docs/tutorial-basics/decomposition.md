---
title: "09 · PCA: decomposition"
sidebar_position: 9
---

## Scenario: PCA

This SDK PCA contract takes a text column and vectorizer settings, not a generic numeric matrix. Use `documents.csv`. It reduces the vectorised document representation to two components. Check output dimensions and whether a target is retained before chaining.

Each call accepts one input blob and writes one output archive. You can run it on an uploaded/generated dataset or one compatible partition. The first key after compute size reads the input, the second protects the output.

Create `lib/decomposition.ts`:

```ts
import type { PCAJobSendRequestModel } from "@parallelmodel/sdk";
import { client, model, size, key } from "./shared";
import { finish } from "./jobs";
import { evaluation, name } from "./transform-common";

export function decompositionRequest(blob: string, textColumn: string, outputName = name("decomposition")): PCAJobSendRequestModel {
  return { input: { input_blob_id: blob, classifier_type: "PCA", classifier_params: { n_components: 2, svd_solver: "auto" },
    text_column: textColumn, file_format: "csv", vectorizer_params: { ngram_range: [1, 1], max_features: 100, min_df: 1 },
    evaluation: evaluation(), generate_graphs: false },
    output: { name: outputName, tags: ["tutorial", "decomposition"] }, request_timeout_seconds: 300 };
}

export async function decomposition(blob: string, textColumn: string) {
  const api = client.decompositionClient;
  return finish(api, await api.sendAsync(model, decompositionRequest(blob, textColumn), size, key, key));
}
```

## Inspect and extract

The response gives `jobId`, `files` and the result manifest. Select an actual filename from `files` and use the extraction endpoint shown in lesson 14. Inspect the new blob before choosing it for another operation. Preserve feature order, target and units explicitly.

## Call the API independently

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"decomposition","blob":"YOUR-INPUT-BLOB","textColumn":"text"}'
```

In the React workbench, choose this operation, enter the input blob ID and relevant column names, then inspect the manifest and extract the required artifact.
