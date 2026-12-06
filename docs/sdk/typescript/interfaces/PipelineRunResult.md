[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineRunResult

Defined in: [pipeline.ts:364](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L364)

Overall run outcome, completed step results, model and dataset references, and failure details when applicable.

## Properties

### dataset?

> `optional` **dataset?**: [`PipelineDatasetReference`](PipelineDatasetReference.md)

Defined in: [pipeline.ts:372](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L372)

Dataset value for this contract.

***

### datasetMetadata?

> `optional` **datasetMetadata?**: [`PipelineDatasetMetadata`](PipelineDatasetMetadata.md)

Defined in: [pipeline.ts:386](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L386)

Dataset Metadata value for this contract.

***

### evaluationReady

> **evaluationReady**: `boolean`

Defined in: [pipeline.ts:382](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L382)

Whether the run marks the model ready for evaluation under the confirmed Training-mode contract.

***

### failure?

> `optional` **failure?**: [`PipelineFailure`](PipelineFailure.md)

Defined in: [pipeline.ts:384](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L384)

Failure value for this contract.

***

### finalPartitions?

> `optional` **finalPartitions?**: [`PipelinePartitionSet`](PipelinePartitionSet.md)

Defined in: [pipeline.ts:378](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L378)

Latest train and test artifact references after completed steps.

***

### input?

> `optional` **input?**: [`PipelineDatasetReference`](PipelineDatasetReference.md)

Defined in: [pipeline.ts:370](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L370)

Inspected dataset used as the input of the run.

***

### model?

> `optional` **model?**: [`PipelineModelReference`](PipelineModelReference.md)

Defined in: [pipeline.ts:380](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L380)

Model value for this contract.

***

### modelId

> **modelId**: `string`

Defined in: [pipeline.ts:368](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L368)

UUID of the ParallelModel model that owns the resource.

***

### prediction?

> `optional` **prediction?**: `unknown`

Defined in: [pipeline.ts:388](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L388)

Prediction value for this contract.

***

### runId

> **runId**: `string`

Defined in: [pipeline.ts:366](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L366)

Unique identifier of the pipeline run.

***

### status

> **status**: [`PipelineExecutionStatus`](../enumerations/PipelineExecutionStatus.md)

Defined in: [pipeline.ts:374](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L374)

Reported status of the resource, job, or operation.

***

### steps

> **steps**: [`PipelineStepResult`](PipelineStepResult.md)[]

Defined in: [pipeline.ts:376](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L376)

Ordered pipeline steps or their execution results.
