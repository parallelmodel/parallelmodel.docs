[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineJobResult

Defined in: pipeline.ts:312

Remote job outcome, collected API responses, extracted artifacts and failures.

## Properties

### artifacts

> **artifacts**: [`PipelineExtractedArtifact`](PipelineExtractedArtifact.md)[]

Defined in: pipeline.ts:324

Artifacts value for this contract.

***

### extractResponses

> **extractResponses**: `unknown`[]

Defined in: pipeline.ts:336

Responses returned by artifact extraction operations.

***

### failures

> **failures**: [`PipelineFailure`](PipelineFailure.md)[]

Defined in: pipeline.ts:326

Failures recorded for this job.

***

### inputBlobIds

> **inputBlobIds**: readonly `string`[]

Defined in: pipeline.ts:318

Identifiers of the input blobs supplied to this job.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: pipeline.ts:314

UUID of the remote job.

***

### logResponses

> **logResponses**: `unknown`[]

Defined in: pipeline.ts:332

Responses collected from job-log retrieval.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: pipeline.ts:316

Dataset partition associated with this operation or artifact.

***

### responses

> **responses**: [`PipelineResponseEvent`](PipelineResponseEvent.md)[]

Defined in: pipeline.ts:322

Response events captured for this job.

***

### resultResponse?

> `optional` **resultResponse?**: `unknown`

Defined in: pipeline.ts:334

Response returned by the result operation.

***

### sendResponse?

> `optional` **sendResponse?**: `unknown`

Defined in: pipeline.ts:328

Response returned by the job submission operation.

***

### status

> **status**: [`PipelineExecutionStatus`](../enumerations/PipelineExecutionStatus.md)

Defined in: pipeline.ts:320

Reported status of the resource, job, or operation.

***

### statusResponses

> **statusResponses**: `unknown`[]

Defined in: pipeline.ts:330

Responses collected during job-status polling.
