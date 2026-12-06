[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetMetadata

Defined in: [pipeline.ts:164](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L164)

Metadata inferred from the downloaded CSV or TSV dataset.

## Properties

### columnCount

> **columnCount**: `number`

Defined in: [pipeline.ts:184](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L184)

Number of columns in the dataset header.

***

### columnDataTypes

> **columnDataTypes**: `Record`\<`string`, `string`\>

Defined in: [pipeline.ts:180](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L180)

Inferred data type for each inspected column.

***

### columns

> **columns**: readonly `string`[]

Defined in: [pipeline.ts:174](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L174)

Columns value for this contract.

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: [pipeline.ts:172](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L172)

Classification of the dataset's feature data.

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: [pipeline.ts:176](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L176)

Ordered names of input feature columns.

***

### fileExtension

> **fileExtension**: `string`

Defined in: [pipeline.ts:168](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L168)

Detected dataset file extension, including the leading dot.

***

### fileFormat

> **fileFormat**: `string`

Defined in: [pipeline.ts:170](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L170)

Format of the dataset file, such as CSV or TSV for pipeline inspection.

***

### fileName?

> `optional` **fileName?**: `string`

Defined in: [pipeline.ts:166](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L166)

File name or artifact name, depending on the operation.

***

### fileSizeBytes

> **fileSizeBytes**: `number`

Defined in: [pipeline.ts:186](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L186)

Size of the file in bytes.

***

### rowCount

> **rowCount**: `number`

Defined in: [pipeline.ts:182](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L182)

Number of data rows, excluding the header.

***

### targetColumn

> **targetColumn**: `string`

Defined in: [pipeline.ts:178](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L178)

Name of the target or label column.
