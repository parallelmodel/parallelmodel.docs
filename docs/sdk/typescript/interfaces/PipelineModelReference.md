[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineModelReference

Defined in: [pipeline.ts:128](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L128)

Reference and feature schema for a trained model.joblib artifact.

## Properties

### acceptsRawInput

> **acceptsRawInput**: `boolean`

Defined in: [pipeline.ts:150](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L150)

Whether raw input is accepted without replaying fitted transformations.

***

### algorithm

> **algorithm**: `string`

Defined in: [pipeline.ts:136](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L136)

Algorithm identifier associated with this operation.

***

### artifactPath

> **artifactPath**: `string`

Defined in: [pipeline.ts:132](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L132)

Path of a file within the job artifact.

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: [pipeline.ts:142](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L142)

Classification of the dataset's feature data.

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: [pipeline.ts:146](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L146)

Reference resolved to an encryption key at execution time.

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: [pipeline.ts:140](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L140)

Ordered names of input feature columns.

***

### modelBlobId

> **modelBlobId**: `string`

Defined in: [pipeline.ts:130](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L130)

Blob identifier of the extracted trained model.

***

### module

> **module**: `string`

Defined in: [pipeline.ts:134](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L134)

API module or pipeline module identifier.

***

### targetColumn?

> `optional` **targetColumn?**: `string` \| `null`

Defined in: [pipeline.ts:144](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L144)

Name of the target or label column.

***

### trainingJobId

> **trainingJobId**: `string`

Defined in: [pipeline.ts:138](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L138)

Identifier of the job that trained the model.

***

### transformationArtifacts

> **transformationArtifacts**: readonly [`PipelineExtractedArtifact`](PipelineExtractedArtifact.md)[]

Defined in: [pipeline.ts:148](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L148)

References to transformation artifacts associated with the model; currently empty for pipeline-trained models.
