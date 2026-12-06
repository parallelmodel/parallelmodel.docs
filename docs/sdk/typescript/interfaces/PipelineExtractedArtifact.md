[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineExtractedArtifact

Defined in: pipeline.ts:114

Reference to an artifact extracted from a remote job and uploaded as a blob.

## Properties

### artifactPath

> **artifactPath**: `string`

Defined in: pipeline.ts:118

Path of a file within the job artifact.

***

### blobId

> **blobId**: `string`

Defined in: pipeline.ts:116

UUID of the stored blob.

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: pipeline.ts:122

Reference resolved to an encryption key at execution time.

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: pipeline.ts:126

Dataset partition associated with this operation or artifact.

***

### role

> **role**: `string`

Defined in: pipeline.ts:120

Role value for this contract.

***

### sourceJobId

> **sourceJobId**: `string`

Defined in: pipeline.ts:124

Identifier of the job that produced the artifact.
