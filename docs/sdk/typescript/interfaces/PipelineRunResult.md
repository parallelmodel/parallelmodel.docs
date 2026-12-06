[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineRunResult

Defined in: pipeline.ts:364

Overall run outcome, completed step results, model and dataset references, and failure details when applicable.

## Properties

### dataset?

> `optional` **dataset?**: [`PipelineDatasetReference`](PipelineDatasetReference.md)

Defined in: pipeline.ts:372

Dataset value for this contract.

***

### datasetMetadata?

> `optional` **datasetMetadata?**: [`PipelineDatasetMetadata`](PipelineDatasetMetadata.md)

Defined in: pipeline.ts:386

Dataset Metadata value for this contract.

***

### evaluationReady

> **evaluationReady**: `boolean`

Defined in: pipeline.ts:382

Whether the run marks the model ready for evaluation under the confirmed Training-mode contract.

***

### failure?

> `optional` **failure?**: [`PipelineFailure`](PipelineFailure.md)

Defined in: pipeline.ts:384

Failure value for this contract.

***

### finalPartitions?

> `optional` **finalPartitions?**: [`PipelinePartitionSet`](PipelinePartitionSet.md)

Defined in: pipeline.ts:378

Latest train and test artifact references after completed steps.

***

### input?

> `optional` **input?**: [`PipelineDatasetReference`](PipelineDatasetReference.md)

Defined in: pipeline.ts:370

Inspected dataset used as the input of the run.

***

### model?

> `optional` **model?**: [`PipelineModelReference`](PipelineModelReference.md)

Defined in: pipeline.ts:380

Model value for this contract.

***

### modelId

> **modelId**: `string`

Defined in: pipeline.ts:368

UUID of the ParallelModel model that owns the resource.

***

### prediction?

> `optional` **prediction?**: `unknown`

Defined in: pipeline.ts:388

Prediction value for this contract.

***

### runId

> **runId**: `string`

Defined in: pipeline.ts:366

Unique identifier of the pipeline run.

***

### status

> **status**: [`PipelineExecutionStatus`](../enumerations/PipelineExecutionStatus.md)

Defined in: pipeline.ts:374

Reported status of the resource, job, or operation.

***

### steps

> **steps**: [`PipelineStepResult`](PipelineStepResult.md)[]

Defined in: pipeline.ts:376

Ordered pipeline steps or their execution results.
