---
title: "05 · Validation, job failures and production considerations"
sidebar_position: 5
---

## Verify both learning paths

Run these checks in your local project before making real remote requests:

```bash
npx tsc --noEmit
npm run build
npm run dev -- --hostname 127.0.0.1
```

| Check | Expected |
| --- | --- |
| Upload / generate | Dataset blob plus actual target and feature names |
| Standalone split | Two different partition blob IDs |
| Individual transformations | Job ID, real manifest, extractable output where supported |
| Training | Successful job and an extracted model.joblib for supported estimators |
| Standalone prediction | Model blob reused, row width matches training features |
| Pipeline baseline | Successful run, model accepts raw features, prediction returned |
| Pipeline diagnostic | Successful diagnostic run if workers support the requested operations; evaluationReady false |

## Troubleshooting

| Symptom | Inspect | Fix |
| --- | --- | --- |
| 401/403 | credentials, region, scope and resource access | correct server-side setup |
| Job polling timeout | module, job ID, status and logs | inspect before retry; cancellation is a separate API action |
| Extraction error | exact manifest filename and archive key | match the actual path and read/write keys |
| Missing target | transformed output schema | do not train on a dataset missing labels |
| Train/test feature mismatch | ordered column names and transformation fitting | preserve a shared fitted schema; do not independently fit for evaluation |
| Prediction error | model blob ID, feature count, key, input units | use the extracted estimator and its fitted feature order |
| Raw input blocked | diagnostic pipeline transformations | replay the fitted chain or use the raw baseline |

For a recorded tree job, inspect `await client.treeClient.statusAsync(model, jobId, size)` and `await client.treeClient.logAsync(model, jobId, size)`. For a pipeline, inspect `run.failure?.module`, `run.failure?.operation` and `run.failure?.jobId`. Do not log raw secrets, keys, private records or full token-bearing HTTP objects.

## Before deployment

This project is a teaching implementation. Protect every endpoint with application authentication and authorization, bind blobs to tenant ownership, validate file size before accepting uploads, validate schema and algorithm parameters, restrict compute costs, store job IDs and encryption-key references securely, and persist pipeline events. Use idempotency, asynchronous workers and a polling or event-based UI instead of holding requests open. Ensure training-only fitting, held-out evaluation and reproducible inference transformations. The SDK snapshot does not automatically replay the fitted training transforms. No example predicts with a diagnostic pipeline on raw input.

For SDK reference and versions see [npm](https://www.npmjs.com/package/@parallelmodel/sdk) and [GitHub](https://github.com/parallelmodel/parallelmodel-typescript).
