[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetReference

Defined in: pipeline.ts:80

Stored dataset reference with schema, format and encryption-key reference.

## Extended by

- [`PipelineArtifactReference`](PipelineArtifactReference.md)

## Properties

### blobId

> **blobId**: `string`

Defined in: pipeline.ts:82

UUID of the stored blob.

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: pipeline.ts:86

Classification of the dataset's feature data.

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: pipeline.ts:92

Reference resolved to an encryption key at execution time.

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: pipeline.ts:88

Ordered names of input feature columns.

***

### fileFormat

> **fileFormat**: `string`

Defined in: pipeline.ts:84

Format of the dataset file, such as CSV or TSV for pipeline inspection.

***

### targetColumn?

> `optional` **targetColumn?**: `string` \| `null`

Defined in: pipeline.ts:90

Name of the target or label column.
