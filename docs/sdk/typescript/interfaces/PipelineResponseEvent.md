[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineResponseEvent

Defined in: pipeline.ts:232

Context and response payload recorded for an individual pipeline operation.

## Properties

### algorithm

> **algorithm**: `string`

Defined in: pipeline.ts:242

Algorithm identifier associated with this operation.

***

### artifactPath?

> `optional` **artifactPath?**: `string`

Defined in: pipeline.ts:258

Path of a file within the job artifact.

***

### attempt

> **attempt**: `number`

Defined in: pipeline.ts:254

Attempt number associated with the operation.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: pipeline.ts:248

UUID of the remote job.

***

### modelId

> **modelId**: `string`

Defined in: pipeline.ts:246

UUID of the ParallelModel model that owns the resource.

***

### module

> **module**: `string`

Defined in: pipeline.ts:240

API module or pipeline module identifier.

***

### operation

> **operation**: [`PipelineOperation`](../enumerations/PipelineOperation.md)

Defined in: pipeline.ts:250

Operation reported by the API or worker.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: pipeline.ts:244

Dataset partition associated with this operation or artifact.

***

### pollNumber?

> `optional` **pollNumber?**: `number`

Defined in: pipeline.ts:256

Status poll number, when available.

***

### receivedAt

> **receivedAt**: `string`

Defined in: pipeline.ts:260

Timestamp at which the SDK recorded the response.

***

### response

> **response**: `unknown`

Defined in: pipeline.ts:262

Response reported by the API or worker.

***

### runId

> **runId**: `string`

Defined in: pipeline.ts:234

Unique identifier of the pipeline run.

***

### sequence

> **sequence**: `number`

Defined in: pipeline.ts:252

Sequence number of the response event in the run.

***

### stepIndex

> **stepIndex**: `number`

Defined in: pipeline.ts:236

Index of the pipeline step associated with the event.

***

### stepName

> **stepName**: `string`

Defined in: pipeline.ts:238

Generated name of the pipeline step.
