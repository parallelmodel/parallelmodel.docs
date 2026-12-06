---
title: "01 · Build a pipeline with generated or uploaded datasets"
sidebar_position: 1
---

The pipeline automates the exact manual handoffs from Step 1. Configure one dataset step, one model-selection step, optional compatible transformations, one trainer (except preparation-only mode) and optional final prediction. The SDK validates this ordering. The two dataset source paths are alternatives, not consecutive steps.

```text
Generated dataset ─┐
                   ├─> model selection -> decision tree -> predict
Uploaded CSV ──────┘
```

The baseline trains a tree on the original numeric features, with no fitted transformations. The same two-feature generator and `points.csv` are used so you can compare the independent and pipeline workflows. The SDK handles download, inspection, extraction and key references itself. `PipelineSteps.datasetUpload` accepts a File/Blob or named bytes; `datasetGenerate` runs the dataset job inside the pipeline.

Create `lib/pipeline.ts`:

```ts
import { PipelineSteps, PipelineMode, PipelinePredictionInputKind,
  PipelineExecutionStatus } from "@parallelmodel/sdk";
import { client, generator, key, model, size, split, tree } from "./shared";

export async function pipeline(file: File | null, row: number[]) {
  const source = file ? PipelineSteps.datasetUpload(file, "target")
    : PipelineSteps.datasetGenerate(generator.package_type, generator.algorithm_type,
        generator.algorithm_params);
  const flow = client.pipelineClient.create(model, {
    mode: PipelineMode.Training, computeSize: size,
    defaultOutputKeyReference: "tutorial", resolveEncryptionKey: () => key,
    pollingInterval: 10_000
  }).configure(
    source,
    PipelineSteps.modelSelection((data, name) =>
      split(data.blobId, data.featureColumns, data.targetColumn!, name)),
    PipelineSteps.tree(({ train, test }, name) =>
      tree(train.blobId, test.blobId, train.featureColumns, train.targetColumn!, name)),
    PipelineSteps.predict("Auto", row, PipelinePredictionInputKind.Raw)
  );

  const run = await flow.runAsync({
    onResponse(event) { console.info(event.stepName, event.operation, event.jobId ?? ""); }
  });
  if (run.status !== PipelineExecutionStatus.Succeeded)
    throw new Error(`Pipeline ${run.status} at ${run.failure?.module} / ${run.failure?.operation}`);
  return { runId: run.runId, datasetBlobId: run.dataset?.blobId,
    modelBlobId: run.model?.modelBlobId, features: run.model?.featureColumns,
    prediction: run.prediction };
}
```

| Source | Descriptor | Output |
| --- | --- | --- |
| Generate | `datasetGenerate` | Generated CSV with discovered feature names |
| Upload | `datasetUpload` | Uploaded CSV inspected using target `target` |
| Existing blob | `datasetExisting` | Existing blob reference inspected under the existing key |

For the existing-blob path replace the `source` descriptor with `PipelineSteps.datasetExisting(blobId)` and supply `datasetInspection: { targetColumn: "target", existingBlobEncryptionKeyReference: "tutorial" }` in options. Use the actual generated target name if reusing a generated dataset. Ensure the resolver maps to the original read key. Do not upload and generate in the same run.

The training mode here has no transformations, so `Raw` is valid for the two-feature numeric tree. `evaluationReady` requires the SDK's explicit confirmed evaluation contract; this example does not claim evaluation readiness. `run.status` is checked before returning model and prediction IDs. The callback reports the step, operation and job ID without leaking credentials.
