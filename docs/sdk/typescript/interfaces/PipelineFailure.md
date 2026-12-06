[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineFailure

Defined in: [pipeline.ts:292](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L292)

Context describing an error during a pipeline operation.

## Properties

### attempt

> **attempt**: `number`

Defined in: [pipeline.ts:306](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L306)

Attempt number associated with the operation.

***

### exception

> **exception**: `unknown`

Defined in: [pipeline.ts:310](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L310)

Error or rejection value associated with the failure.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: [pipeline.ts:304](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L304)

UUID of the remote job.

***

### module

> **module**: `string`

Defined in: [pipeline.ts:298](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L298)

API module or pipeline module identifier.

***

### operation?

> `optional` **operation?**: [`PipelineOperation`](../enumerations/PipelineOperation.md)

Defined in: [pipeline.ts:302](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L302)

Operation value for this contract.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: [pipeline.ts:300](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L300)

Dataset partition associated with this operation or artifact.

***

### runId

> **runId**: `string`

Defined in: [pipeline.ts:294](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L294)

Unique identifier of the pipeline run.

***

### stepIndex

> **stepIndex**: `number`

Defined in: [pipeline.ts:296](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L296)

Index of the pipeline step associated with the event.

***

### willRetry

> **willRetry**: `boolean`

Defined in: [pipeline.ts:308](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L308)

Whether the failed operation is scheduled for another attempt.
