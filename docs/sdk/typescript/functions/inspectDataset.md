[**ParallelModel TypeScript SDK**](../index.md)

***

# Function: inspectDataset()

> **inspectDataset**(`bytes`, `fileName`, `options?`, `features?`, `targets?`): [`PipelineDatasetMetadata`](../interfaces/PipelineDatasetMetadata.md)

Defined in: [pipeline.ts:448](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L448)

Parses a CSV or TSV dataset, validates its schema and infers column types and feature metadata.

## Parameters

### bytes

`Uint8Array`

Raw file or dataset bytes.

### fileName

`string` \| `undefined`

File name or artifact name, depending on the operation.

### options?

[`PipelineDatasetInspectionOptions`](../interfaces/PipelineDatasetInspectionOptions.md) = `{}`

Dataset schema, format and feature selection overrides.

### features?

readonly `string`[]

Optional feature names used to restrict dataset inspection.

### targets?

readonly `string`[]

Optional target names used to identify and exclude labels during inspection.

## Returns

[`PipelineDatasetMetadata`](../interfaces/PipelineDatasetMetadata.md)

The detected file format, schema, column types and dataset dimensions.

## Throws

Error if the format, columns, target or rows are invalid.
