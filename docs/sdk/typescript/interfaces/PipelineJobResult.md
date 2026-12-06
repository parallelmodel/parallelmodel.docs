[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineJobResult

Defined in: [pipeline.ts:312](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L312)

Remote job outcome, collected API responses, extracted artifacts and failures.

## Properties

### artifacts

> **artifacts**: [`PipelineExtractedArtifact`](PipelineExtractedArtifact.md)[]

Defined in: [pipeline.ts:324](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L324)

Artifacts value for this contract.

***

### extractResponses

> **extractResponses**: `unknown`[]

Defined in: [pipeline.ts:336](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L336)

Responses returned by artifact extraction operations.

***

### failures

> **failures**: [`PipelineFailure`](PipelineFailure.md)[]

Defined in: [pipeline.ts:326](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L326)

Failures recorded for this job.

***

### inputBlobIds

> **inputBlobIds**: readonly `string`[]

Defined in: [pipeline.ts:318](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L318)

Identifiers of the input blobs supplied to this job.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: [pipeline.ts:314](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L314)

UUID of the remote job.

***

### logResponses

> **logResponses**: `unknown`[]

Defined in: [pipeline.ts:332](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L332)

Responses collected from job-log retrieval.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: [pipeline.ts:316](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L316)

Dataset partition associated with this operation or artifact.

***

### responses

> **responses**: [`PipelineResponseEvent`](PipelineResponseEvent.md)[]

Defined in: [pipeline.ts:322](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L322)

Response events captured for this job.

***

### resultResponse?

> `optional` **resultResponse?**: `unknown`

Defined in: [pipeline.ts:334](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L334)

Response returned by the result operation.

***

### sendResponse?

> `optional` **sendResponse?**: `unknown`

Defined in: [pipeline.ts:328](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L328)

Response returned by the job submission operation.

***

### status

> **status**: [`PipelineExecutionStatus`](../enumerations/PipelineExecutionStatus.md)

Defined in: [pipeline.ts:320](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L320)

Reported status of the resource, job, or operation.

***

### statusResponses

> **statusResponses**: `unknown`[]

Defined in: [pipeline.ts:330](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L330)

Responses collected during job-status polling.
