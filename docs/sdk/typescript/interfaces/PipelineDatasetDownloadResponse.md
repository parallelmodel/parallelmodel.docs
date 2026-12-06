[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetDownloadResponse

Defined in: [pipeline.ts:188](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L188)

Metadata reported by the pipeline after downloading a dataset.

## Properties

### blobId

> **blobId**: `string`

Defined in: [pipeline.ts:190](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L190)

UUID of the stored blob.

***

### fileName?

> `optional` **fileName?**: `string`

Defined in: [pipeline.ts:192](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L192)

File name or artifact name, depending on the operation.

***

### fileSizeBytes

> **fileSizeBytes**: `number`

Defined in: [pipeline.ts:194](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L194)

Size of the file in bytes.
