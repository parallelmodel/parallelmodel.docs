---
title: "13 · Predict using an existing trained model"
sidebar_position: 13
---

Prediction is independent of the training lifecycle. Reuse a model blob ID and the exact training schema. The browser supplies values, not an encryption key or SDK credential. The target column is excluded. The example handles numeric estimators, not every text or clustering model.

Create `lib/prediction.ts`:

```ts
import { client, key, model } from "./shared";
import { payload } from "./jobs";

export async function predict(modelBlobId: string, features: string[], row: number[]) {
  if (!features.length || features.length !== row.length || !row.every(Number.isFinite))
    throw new Error("Prediction row must match the model feature order");
  const values = Object.fromEntries(features.map((name, i) => [name, row[i]]));
  const response = await client.predictClient.sendAsync(model, {
    model_id: model, request_id: crypto.randomUUID(), input: {
      model_blob_id: modelBlobId, model_file_path: null, feature_columns: features,
      input_values: [values], data_type: "numeric", input_layout: "auto", inference_type: "Auto"
    }
  }, key);
  return payload(response);
}
```

For `points.csv`, pass `features: ["x1","x2"]` and `row: [2,3]`. The API receives named inputs in the correct order. A typical classifier response includes `predictions[0].values.prediction_0`; inspect the full response for other inference types. Do not use raw values with an estimator trained on scaled, vectorized or otherwise transformed features. Replay the exact fitted training transformations first, or supply already-transformed inputs.

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"predict","modelBlobId":"MODEL-BLOB","features":["x1","x2"],"row":[2,3]}'
```
