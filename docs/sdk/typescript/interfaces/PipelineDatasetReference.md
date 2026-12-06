[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetReference

Defined in: [pipeline.ts:80](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L80)

Stored dataset reference with schema, format and encryption-key reference.

## Extended by

- [`PipelineArtifactReference`](PipelineArtifactReference.md)

## Properties

### blobId

> **blobId**: `string`

Defined in: [pipeline.ts:82](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L82)

UUID of the stored blob.

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: [pipeline.ts:86](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L86)

Classification of the dataset's feature data.

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: [pipeline.ts:92](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L92)

Reference resolved to an encryption key at execution time.

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: [pipeline.ts:88](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L88)

Ordered names of input feature columns.

***

### fileFormat

> **fileFormat**: `string`

Defined in: [pipeline.ts:84](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L84)

Format of the dataset file, such as CSV or TSV for pipeline inspection.

***

### targetColumn?

> `optional` **targetColumn?**: `string` \| `null`

Defined in: [pipeline.ts:90](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L90)

Name of the target or label column.
