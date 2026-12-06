[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetInspectionOptions

Defined in: [pipeline.ts:152](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L152)

Overrides and exclusions used when inspecting dataset columns and format.

## Properties

### dataKind?

> `optional` **dataKind?**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: [pipeline.ts:158](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L158)

Classification of the dataset's feature data.

***

### excludedColumns?

> `optional` **excludedColumns?**: readonly `string`[]

Defined in: [pipeline.ts:162](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L162)

Column names excluded from the detected feature list.

***

### existingBlobEncryptionKeyReference?

> `optional` **existingBlobEncryptionKeyReference?**: `string`

Defined in: [pipeline.ts:160](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L160)

Key reference used to download an existing dataset blob.

***

### fileFormat?

> `optional` **fileFormat?**: `string`

Defined in: [pipeline.ts:156](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L156)

Format of the dataset file, such as CSV or TSV for pipeline inspection.

***

### targetColumn?

> `optional` **targetColumn?**: `string`

Defined in: [pipeline.ts:154](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L154)

Name of the target or label column.
