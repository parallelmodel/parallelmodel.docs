---
title: "05 · Split data with model selection"
sidebar_position: 5
---

Start with a generated or uploaded numeric dataset. Model selection is the train/test split, not a choice of estimator. The shared `split` request uses `train_test_split`, a reproducible 80/20 split with stratification for classification. For regression or unlabeled text, use a different split configuration and do not stratify continuous targets.

Create `lib/selection.ts`:

```ts
import { client, model, size, key, split } from "./shared";
import { finish, extractFile } from "./jobs";

export async function select(blob: string, features: string[], target: string, stratify = true) {
  const api = client.modelSelectionClient;
  const req = split(blob, features, target, `split-${crypto.randomUUID()}.zip`, stratify);
  const done = await finish(api, await api.sendAsync(model, req, size, key, key));
  const train = await extractFile(api, done.jobId, "train.csv");
  const test = await extractFile(api, done.jobId, "test.csv");
  return { jobId: done.jobId, train, test, features, target, files: done.files };
}
```

The output has two different blob IDs with identical ordered features and target. Keep the test partition separate and do not fit preprocessing to it for a production evaluation. For tiny datasets, stratification can fail if a class has too few rows.

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"split","blob":"YOUR-DATASET-BLOB","features":["x1","x2"],"target":"target"}'
```
Use the actual feature names returned by the generated dataset when that is your source.

For regression, submit the same endpoint with `"stratify": false`. Upload a numeric CSV with a continuous target (for isotonic use exactly one feature). For example, save `regression.csv`:

```csv
x1,target
0,0.2
1,1.1
2,2.3
3,3.1
4,4.2
5,5.3
6,6.1
7,7.4
8,8.1
9,9.2
10,10.4
11,11.2
```

Upload it, use its returned feature list and split with `stratify: false`, then select the isotonic or kernel ridge trainer. This is a miniature contract demonstration, not a reliable regression benchmark.
