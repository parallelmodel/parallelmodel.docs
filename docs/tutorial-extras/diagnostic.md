---
title: "02 · Compose imputation, preprocessing and training"
sidebar_position: 2
---

## Why diagnostic training is a separate mode

The uploaded SDK fits each transformation separately on train and test partitions. That is not equivalent to fitting on train and transforming test with the same fitted object. The SDK intentionally rejects transformations in ordinary `Training` mode. Use `DiagnosticTraining` with `allowIndependentPartitionFitForDiagnostics: true` only for exploring jobs and checking their interfaces. The result must not be represented as a valid production model evaluation. It will not accept raw input for prediction.

This lesson runs the generated or uploaded numeric source through split, mean imputation, scaling and LinearSVC. It returns an inspection summary rather than a prediction. The imputation and preprocessing factories reuse the typed standalone requests. `imputed.csv` and `transformed.csv` are the SDK defaults for those descriptors.

Create `lib/diagnostic.ts`:

```ts
import { PipelineSteps, PipelineMode, PipelineExecutionStatus } from "@parallelmodel/sdk";
import { client, model, size, key, generator, split } from "./shared";
import { imputeRequest } from "./impute";
import { preprocessingRequest } from "./preprocessing";
import { svmRequest } from "./training";

export async function diagnosticPipeline(file: File | null) {
  const source = file ? PipelineSteps.datasetUpload(file, "target")
    : PipelineSteps.datasetGenerate(generator.package_type, generator.algorithm_type, generator.algorithm_params);
  const flow = client.pipelineClient.create(model, {
    mode: PipelineMode.DiagnosticTraining, allowIndependentPartitionFitForDiagnostics: true,
    computeSize: size, defaultOutputKeyReference: "tutorial", resolveEncryptionKey: () => key,
    pollingInterval: 10_000
  }).configure(source,
    PipelineSteps.modelSelection((data, name) => split(data.blobId, data.featureColumns, data.targetColumn!, name)),
    PipelineSteps.impute((part, name) => imputeRequest(part.blobId, [...part.featureColumns], part.targetColumn!, name)),
    PipelineSteps.preprocessing((part, name) => preprocessingRequest(part.blobId, [...part.featureColumns], part.targetColumn!, name)),
    PipelineSteps.svm(({ train, test }, name) => svmRequest(train.blobId, test.blobId, [...train.featureColumns], train.targetColumn!, name))
  );
  const run = await flow.runAsync({ onResponse(event) {
    console.info(event.stepName, event.partition, event.operation, event.jobId ?? "");
  } });
  if (run.status !== PipelineExecutionStatus.Succeeded)
    throw new Error(`Diagnostic pipeline failed at ${run.failure?.module} / ${run.failure?.operation}`);
  return { runId: run.runId, status: run.status, evaluationReady: run.evaluationReady,
    datasetBlobId: run.dataset?.blobId, modelBlobId: run.model?.modelBlobId,
    features: run.model?.featureColumns, acceptsRawInput: run.model?.acceptsRawInput,
    steps: run.steps.map(step => ({ name: step.name, status: step.status })) };
}
```

## Additional pipeline stages

| Descriptor | Request factory from Step 1 | Required extra configuration |
| --- | --- | --- |
| `featureExtraction` | `feature_extractionRequest` | Actual output artifact basename and schema resolver; text input |
| `decomposition` | `decompositionRequest` | Actual output artifact basename and schema resolver; text input |
| `randomProjection` | `random_projectionRequest` | Actual output artifact basename and schema resolver; numeric input |
| `featureSelection` | `feature_selectionRequest` | Actual output artifact basename and schema resolver; labelled numeric input |
| `impute` | `imputeRequest` | Default imputed.csv; optional schema resolver |
| `preprocessing` | `preprocessingRequest` | Default transformed.csv; optional schema resolver |

The first four descriptors require a schema resolver. The supplied SDK does not promise a common output filename or consistent schema for all those algorithms. First perform the matching standalone operation, inspect both partition outputs, and determine the exact filename and features from the worker result. If the target is absent, do not use that output as a supervised training partition. A text vectorizer fitted independently on both partitions may create incompatible vocabularies; equal column names alone do not establish equal representations.

For example, after verifying SelectKBest's output filename and metadata, use this factory to construct a descriptor. The schema resolver must read the actual output names from that job's manifest or metadata; the argument here is a caller-supplied function, not invented metadata. The same pattern applies to the other schema-changing descriptors.

```ts
import { PipelineSteps, type PipelineJobResult, type PipelineDatasetReference } from "@parallelmodel/sdk";
import { feature_selectionRequest } from "./feature-selection";

type ResolvedSchema = Pick<PipelineDatasetReference, "featureColumns" | "targetColumn" | "dataKind">;
export function selectFeaturesStep(outputArtifact: string,
    resolveSchema: (job: PipelineJobResult) => ResolvedSchema) {
  return PipelineSteps.featureSelection((part, name) =>
    feature_selectionRequest(part.blobId, [...part.featureColumns], part.targetColumn!, name),
    outputArtifact, resolveSchema);
}
```

Use `PreparationOnly` instead of `DiagnosticTraining` when you want to stop after data preparation: still include dataset and model selection and opt in to independent diagnostic fitting, then omit the trainer and predict descriptors. For a real deployed model, use a verified train-fitted transformation chain with replay at inference; this SDK snapshot does not automatically replay transformations.


## Construct the other schema-changing steps

The following functions use the exact SDK descriptor signatures. Pass the verified output basename and resolver obtained during the standalone walkthrough. They are building blocks, not a single chain to run in this order: text extraction and text decomposition each take raw text in this SDK, whereas random projection and feature selection take numeric features. Do not feed an arbitrary transformed blob into a text-only request.

```ts
import { PipelineSteps, type PipelineJobResult, type PipelineDatasetReference } from "@parallelmodel/sdk";
import { feature_extractionRequest } from "./feature-extraction";
import { decompositionRequest } from "./decomposition";
import { random_projectionRequest } from "./random-projection";

type Schema = Pick<PipelineDatasetReference, "featureColumns" | "targetColumn" | "dataKind">;
type Resolver = (job: PipelineJobResult) => Schema;

export function textExtractionStep(textColumn: string, artifact: string, schema: Resolver) {
  return PipelineSteps.featureExtraction((part, name) =>
    feature_extractionRequest(part.blobId, textColumn, name), artifact, schema);
}
export function textDecompositionStep(textColumn: string, artifact: string, schema: Resolver) {
  return PipelineSteps.decomposition((part, name) =>
    decompositionRequest(part.blobId, textColumn, name), artifact, schema);
}
export function numericProjectionStep(artifact: string, schema: Resolver) {
  return PipelineSteps.randomProjection((part, name) =>
    random_projectionRequest(part.blobId, [...part.featureColumns], part.targetColumn!, name),
    artifact, schema);
}
```

Place these helpers in `lib/optional-pipeline-steps.ts` if needed. Use a preparation-only pipeline for exploratory transformations and select a source appropriate to the stage. For example, upload `documents.csv` for text extraction, split it using a compatible labelled-text split, then add the verified text extraction descriptor. Do not call the raw numeric prediction step on its output. If your worker does not return enough schema metadata to implement the synchronous resolver, keep that operation standalone until its contract is established.

## Alternative trainers

The SDK has `tree`, `svm`, `neuralNetwork`, `linearModel`, `ensemble`, `naiveBayes`, `neighbors`, `gaussianProcess`, `kernelRidge` and `isotonic` pipeline training descriptors. Reuse the corresponding request factories from Step 1. For instance, replace the tree descriptor in the raw baseline with `PipelineSteps.svm(({train,test},name) => svmRequest(train.blobId,test.blobId,[...train.featureColumns],train.targetColumn!,name))` after importing `svmRequest`. Regression trainers require regression data, a non-stratified split and appropriate numeric inputs. The pipeline SDK does not expose a cluster training descriptor in this version; use its standalone client.
