[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineDatasetMetadata

Defined in: pipeline.ts:164

Metadata inferred from the downloaded CSV or TSV dataset.

## Properties

### columnCount

> **columnCount**: `number`

Defined in: pipeline.ts:184

Number of columns in the dataset header.

***

### columnDataTypes

> **columnDataTypes**: `Record`\<`string`, `string`\>

Defined in: pipeline.ts:180

Inferred data type for each inspected column.

***

### columns

> **columns**: readonly `string`[]

Defined in: pipeline.ts:174

Columns value for this contract.

***

### dataKind

> **dataKind**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: pipeline.ts:172

Classification of the dataset's feature data.

***

### featureColumns

> **featureColumns**: readonly `string`[]

Defined in: pipeline.ts:176

Ordered names of input feature columns.

***

### fileExtension

> **fileExtension**: `string`

Defined in: pipeline.ts:168

Detected dataset file extension, including the leading dot.

***

### fileFormat

> **fileFormat**: `string`

Defined in: pipeline.ts:170

Format of the dataset file, such as CSV or TSV for pipeline inspection.

***

### fileName?

> `optional` **fileName?**: `string`

Defined in: pipeline.ts:166

File name or artifact name, depending on the operation.

***

### fileSizeBytes

> **fileSizeBytes**: `number`

Defined in: pipeline.ts:186

Size of the file in bytes.

***

### rowCount

> **rowCount**: `number`

Defined in: pipeline.ts:182

Number of data rows, excluding the header.

***

### targetColumn

> **targetColumn**: `string`

Defined in: pipeline.ts:178

Name of the target or label column.
