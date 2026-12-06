[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetInspectionOptions

Defined in: pipeline.ts:152

Overrides and exclusions used when inspecting dataset columns and format.

## Properties

### dataKind?

> `optional` **dataKind?**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: pipeline.ts:158

Classification of the dataset's feature data.

***

### excludedColumns?

> `optional` **excludedColumns?**: readonly `string`[]

Defined in: pipeline.ts:162

Column names excluded from the detected feature list.

***

### existingBlobEncryptionKeyReference?

> `optional` **existingBlobEncryptionKeyReference?**: `string`

Defined in: pipeline.ts:160

Key reference used to download an existing dataset blob.

***

### fileFormat?

> `optional` **fileFormat?**: `string`

Defined in: pipeline.ts:156

Format of the dataset file, such as CSV or TSV for pipeline inspection.

***

### targetColumn?

> `optional` **targetColumn?**: `string`

Defined in: pipeline.ts:154

Name of the target or label column.
