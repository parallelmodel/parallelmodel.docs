[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineArtifactReference

Defined in: [pipeline.ts:100](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L100)

Dataset artifact reference augmented with its source job, path and partition.

## Extends

- [`PipelineDatasetReference`](PipelineDatasetReference.md)

## Properties

### artifactPath

> **artifactPath**: `string`

Defined in: [pipeline.ts:102](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L102)

Path of a file within the job artifact.

***

### blobId

> **blobId**: `string`

Defined in: [pipeline.ts:82](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L82)

UUID of the stored blob.

#### Inherited from

[`PipelineDatasetReference`](PipelineDatasetReference.md).[`blobId`](PipelineDatasetReference.md#blobid)

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: [pipeline.ts:86](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L86)

Classification of the dataset's feature data.

#### Inherited from

[`PipelineDatasetReference`](PipelineDatasetReference.md).[`dataKind`](PipelineDatasetReference.md#datakind)

***

### encryptionKeyReference

> **encryptionKeyReference**: `string`

Defined in: [pipeline.ts:92](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L92)

Reference resolved to an encryption key at execution time.

#### Inherited from

[`PipelineDatasetReference`](PipelineDatasetReference.md).[`encryptionKeyReference`](PipelineDatasetReference.md#encryptionkeyreference)

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: [pipeline.ts:88](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L88)

Ordered names of input feature columns.

#### Inherited from

[`PipelineDatasetReference`](PipelineDatasetReference.md).[`featureColumns`](PipelineDatasetReference.md#featurecolumns)

***

### fileFormat

> **fileFormat**: `string`

Defined in: [pipeline.ts:84](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L84)

Format of the dataset file, such as CSV or TSV for pipeline inspection.

#### Inherited from

[`PipelineDatasetReference`](PipelineDatasetReference.md).[`fileFormat`](PipelineDatasetReference.md#fileformat)

***

### partition

> **partition**: [`PipelinePartition`](../enumerations/PipelinePartition.md)

Defined in: [pipeline.ts:106](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L106)

Dataset partition associated with this operation or artifact.

***

### sourceJobId

> **sourceJobId**: `string`

Defined in: [pipeline.ts:104](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L104)

Identifier of the job that produced the artifact.

***

### targetColumn?

> `optional` **targetColumn?**: `string` \| `null`

Defined in: [pipeline.ts:90](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L90)

Name of the target or label column.

#### Inherited from

[`PipelineDatasetReference`](PipelineDatasetReference.md).[`targetColumn`](PipelineDatasetReference.md#targetcolumn)
