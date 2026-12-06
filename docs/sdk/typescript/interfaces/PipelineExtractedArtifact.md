[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineExtractedArtifact

Defined in: [pipeline.ts:114](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L114)

Reference to an artifact extracted from a remote job and uploaded as a blob.

## Properties

### artifactPath

> **artifactPath**: `string`

Defined in: [pipeline.ts:118](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L118)

Path of a file within the job artifact.

***

### blobId

> **blobId**: `string`

Defined in: [pipeline.ts:116](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L116)

UUID of the stored blob.

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: [pipeline.ts:122](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L122)

Reference resolved to an encryption key at execution time.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: [pipeline.ts:126](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L126)

Dataset partition associated with this operation or artifact.

***

### role

> **role**: `string`

Defined in: [pipeline.ts:120](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L120)

Role value for this contract.

***

### sourceJobId

> **sourceJobId**: `string`

Defined in: [pipeline.ts:124](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L124)

Identifier of the job that produced the artifact.
