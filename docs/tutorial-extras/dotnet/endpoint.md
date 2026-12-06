---
title: "04 \u00b7 ASP.NET Core pipeline endpoints"
sidebar_position: 4
---

The [standalone API host](../../tutorial-basics/dotnet/endpoint.md) already includes both pipeline endpoints. Reuse the same singleton workbench and server-side configuration. The application-level endpoint orchestrates the remote SDK jobs; it does not require a separate native pipeline REST endpoint.

## Generate a dataset, train and optionally predict

Save `pipeline.json` with the following JSON. Omit `values` if you want to train first and predict later.

```json
{
  "operation": "pipeline-generate",
  "algorithm": "tree",
  "values": [
    0.2,
    -0.4
  ]
}
```

```powershell
curl.exe -X POST http://localhost:5070/api/pipelines/generated -H "Content-Type: application/json" --data-binary "@pipeline.json"
```

## Upload a CSV and train

```powershell
curl.exe -X POST http://localhost:5070/api/pipelines/uploaded -F "file=@points.csv" -F "target=target" -F "algorithm=tree"
```

The form's target is required for supervised learning. The server stages the file and passes its local path into `PipelineSteps.DatasetUpload`. The returned model reference is reused by `POST /api/steps` with operation `predict`.

## Response shape (illustrative, not a live response)

```json
{
  "runId": "<run-guid>",
  "status": "Succeeded",
  "evaluationReady": false,
  "dataset": {
    "blobId": "<dataset-guid>",
    "featureColumns": [
      "x1",
      "x2"
    ],
    "targetColumn": "target"
  },
  "model": {
    "modelBlobId": "<joblib-guid>",
    "featureColumns": [
      "x1",
      "x2"
    ],
    "targetColumn": "target",
    "acceptsRawInput": true,
    "algorithm": "DecisionTreeClassifier"
  },
  "steps": [
    {
      "index": 1,
      "name": "<dataset-step-name>",
      "module": "Dataset",
      "status": "Succeeded"
    }
  ],
  "failure": null,
  "prediction": null
}
```

The real response lists all executed steps and the actual inferred schema. A 422 response may include a partial run summary; do not use the model if the overall run failed. The API passes request cancellation to the SDK, but remote compute may survive local cancellation. For reliable production orchestration, persist a run record, queue a background work item, return 202 immediately, and provide separate authenticated status/results routes. This sample does not implement persistent queuing or distributed locking.

A React client can use the [React .NET workbench](../../tutorial-basics/dotnet/react.md) to call both routes; the original TypeScript workbench remains available as an alternative backend.
