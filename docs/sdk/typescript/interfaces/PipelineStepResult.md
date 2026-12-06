[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineStepResult

Defined in: [pipeline.ts:338](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L338)

Outcome and artifacts of an individual pipeline step.

## Properties

### algorithm

> **algorithm**: `string`

Defined in: [pipeline.ts:346](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L346)

Algorithm identifier associated with this operation.

***

### dataset?

> `optional` **dataset?**: [`PipelineDatasetReference`](PipelineDatasetReference.md)

Defined in: [pipeline.ts:358](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L358)

Dataset value for this contract.

***

### datasetMetadata?

> `optional` **datasetMetadata?**: [`PipelineDatasetMetadata`](PipelineDatasetMetadata.md)

Defined in: [pipeline.ts:360](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L360)

Dataset Metadata value for this contract.

***

### evaluationReady

> **evaluationReady**: `boolean`

Defined in: [pipeline.ts:356](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L356)

Whether the run marks the model ready for evaluation under the confirmed Training-mode contract.

***

### index

> **index**: `number`

Defined in: [pipeline.ts:340](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L340)

Index value for this contract.

***

### jobs

> **jobs**: [`PipelineJobResult`](PipelineJobResult.md)[]

Defined in: [pipeline.ts:350](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L350)

Jobs value for this contract.

***

### model?

> `optional` **model?**: [`PipelineModelReference`](PipelineModelReference.md)

Defined in: [pipeline.ts:354](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L354)

Model value for this contract.

***

### module

> **module**: `string`

Defined in: [pipeline.ts:344](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L344)

API module or pipeline module identifier.

***

### name

> **name**: `string`

Defined in: [pipeline.ts:342](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L342)

Name of the resource or output artifact.

***

### partitions?

> `optional` **partitions?**: [`PipelinePartitionSet`](PipelinePartitionSet.md)

Defined in: [pipeline.ts:352](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L352)

Partitions value for this contract.

***

### prediction?

> `optional` **prediction?**: `unknown`

Defined in: [pipeline.ts:362](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L362)

Prediction value for this contract.

***

### status

> **status**: [`PipelineExecutionStatus`](../enumerations/PipelineExecutionStatus.md)

Defined in: [pipeline.ts:348](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L348)

Reported status of the resource, job, or operation.
