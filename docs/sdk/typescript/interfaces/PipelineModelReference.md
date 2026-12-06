[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineModelReference

Defined in: pipeline.ts:128

Reference and feature schema for a trained model.joblib artifact.

## Properties

### acceptsRawInput

> **acceptsRawInput**: `boolean`

Defined in: pipeline.ts:150

Whether raw input is accepted without replaying fitted transformations.

***

### algorithm

> **algorithm**: `string`

Defined in: pipeline.ts:136

Algorithm identifier associated with this operation.

***

### artifactPath

> **artifactPath**: `string`

Defined in: pipeline.ts:132

Path of a file within the job artifact.

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: pipeline.ts:142

Classification of the dataset's feature data.

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: pipeline.ts:146

Reference resolved to an encryption key at execution time.

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: pipeline.ts:140

Ordered names of input feature columns.

***

### modelBlobId

> **modelBlobId**: `string`

Defined in: pipeline.ts:130

Blob identifier of the extracted trained model.

***

### module

> **module**: `string`

Defined in: pipeline.ts:134

API module or pipeline module identifier.

***

### targetColumn?

> `optional` **targetColumn?**: `string` \| `null`

Defined in: pipeline.ts:144

Name of the target or label column.

***

### trainingJobId

> **trainingJobId**: `string`

Defined in: pipeline.ts:138

Identifier of the job that trained the model.

***

### transformationArtifacts

> **transformationArtifacts**: readonly [`PipelineExtractedArtifact`](PipelineExtractedArtifact.md)[]

Defined in: pipeline.ts:148

References to transformation artifacts associated with the model; currently empty for pipeline-trained models.
