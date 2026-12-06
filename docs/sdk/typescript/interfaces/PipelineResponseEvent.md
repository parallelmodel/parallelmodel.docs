[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineResponseEvent

Defined in: [pipeline.ts:232](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L232)

Context and response payload recorded for an individual pipeline operation.

## Properties

### algorithm

> **algorithm**: `string`

Defined in: [pipeline.ts:242](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L242)

Algorithm identifier associated with this operation.

***

### artifactPath?

> `optional` **artifactPath?**: `string`

Defined in: [pipeline.ts:258](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L258)

Path of a file within the job artifact.

***

### attempt

> **attempt**: `number`

Defined in: [pipeline.ts:254](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L254)

Attempt number associated with the operation.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: [pipeline.ts:248](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L248)

UUID of the remote job.

***

### modelId

> **modelId**: `string`

Defined in: [pipeline.ts:246](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L246)

UUID of the ParallelModel model that owns the resource.

***

### module

> **module**: `string`

Defined in: [pipeline.ts:240](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L240)

API module or pipeline module identifier.

***

### operation

> **operation**: [`PipelineOperation`](../enumerations/PipelineOperation.md)

Defined in: [pipeline.ts:250](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L250)

Operation reported by the API or worker.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: [pipeline.ts:244](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L244)

Dataset partition associated with this operation or artifact.

***

### pollNumber?

> `optional` **pollNumber?**: `number`

Defined in: [pipeline.ts:256](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L256)

Status poll number, when available.

***

### receivedAt

> **receivedAt**: `string`

Defined in: [pipeline.ts:260](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L260)

Timestamp at which the SDK recorded the response.

***

### response

> **response**: `unknown`

Defined in: [pipeline.ts:262](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L262)

Response reported by the API or worker.

***

### runId

> **runId**: `string`

Defined in: [pipeline.ts:234](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L234)

Unique identifier of the pipeline run.

***

### sequence

> **sequence**: `number`

Defined in: [pipeline.ts:252](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L252)

Sequence number of the response event in the run.

***

### stepIndex

> **stepIndex**: `number`

Defined in: [pipeline.ts:236](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L236)

Index of the pipeline step associated with the event.

***

### stepName

> **stepName**: `string`

Defined in: [pipeline.ts:238](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L238)

Generated name of the pipeline step.
