[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineFailure

Defined in: pipeline.ts:292

Context describing an error during a pipeline operation.

## Properties

### attempt

> **attempt**: `number`

Defined in: pipeline.ts:306

Attempt number associated with the operation.

***

### exception

> **exception**: `unknown`

Defined in: pipeline.ts:310

Error or rejection value associated with the failure.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: pipeline.ts:304

UUID of the remote job.

***

### module

> **module**: `string`

Defined in: pipeline.ts:298

API module or pipeline module identifier.

***

### operation?

> `optional` **operation?**: [`PipelineOperation`](../enumerations/PipelineOperation.md)

Defined in: pipeline.ts:302

Operation value for this contract.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: pipeline.ts:300

Dataset partition associated with this operation or artifact.

***

### runId

> **runId**: `string`

Defined in: pipeline.ts:294

Unique identifier of the pipeline run.

***

### stepIndex

> **stepIndex**: `number`

Defined in: pipeline.ts:296

Index of the pipeline step associated with the event.

***

### willRetry

> **willRetry**: `boolean`

Defined in: pipeline.ts:308

Whether the failed operation is scheduled for another attempt.
