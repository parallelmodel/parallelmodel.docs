[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IPipelineStep

Defined in: [pipeline.ts:393](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L393)

Descriptor defining a pipeline step and its request factory, artifact selection and optional callbacks.

## Properties

### algorithm

> **algorithm**: `string`

Defined in: [pipeline.ts:399](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L399)

Algorithm identifier associated with this operation.

***

### blobId?

> `optional` **blobId?**: `string`

Defined in: [pipeline.ts:411](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L411)

UUID of the stored blob.

***

### callbacks?

> `optional` **callbacks?**: [`PipelineCallbacks`](PipelineCallbacks.md)

Defined in: [pipeline.ts:401](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L401)

Optional pipeline lifecycle and operation-specific callbacks.

***

### dataKind?

> `optional` **dataKind?**: [`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Defined in: [pipeline.ts:417](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L417)

Classification of the dataset's feature data.

***

### dataset?

> `optional` **dataset?**: [`PipelineDatasetReference`](PipelineDatasetReference.md)

Defined in: [pipeline.ts:413](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L413)

Dataset value for this contract.

***

### factory?

> `optional` **factory?**: (...`args`) => `unknown`

Defined in: [pipeline.ts:403](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L403)

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

#### Parameters

##### args

...`any`[]

#### Returns

`unknown`

***

### inputKind?

> `optional` **inputKind?**: [`PipelinePredictionInputKind`](../enumerations/PipelinePredictionInputKind.md)

Defined in: [pipeline.ts:421](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L421)

Whether prediction rows represent raw or already transformed input.

***

### kind

> **kind**: [`PipelineStepKind`](../enumerations/PipelineStepKind.md)

Defined in: [pipeline.ts:395](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L395)

Kind value for this contract.

***

### module

> **module**: `string`

Defined in: [pipeline.ts:397](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L397)

API module or pipeline module identifier.

***

### outputArtifact?

> `optional` **outputArtifact?**: `string`

Defined in: [pipeline.ts:405](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L405)

Expected output artifact file name or path used for selection.

***

### requestTimeoutSeconds?

> `optional` **requestTimeoutSeconds?**: `number`

Defined in: [pipeline.ts:423](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L423)

Requested server-side execution timeout, in seconds.

***

### resolveSchema?

> `optional` **resolveSchema?**: `SchemaResolver`

Defined in: [pipeline.ts:407](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L407)

Callback that resolves the feature schema from a transformation job result.

***

### rows?

> `optional` **rows?**: readonly (readonly `unknown`[])[]

Defined in: [pipeline.ts:419](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L419)

Prediction rows in the same feature order as the trained model.

***

### source?

> `optional` **source?**: [`UploadSource`](../type-aliases/UploadSource.md)

Defined in: [pipeline.ts:409](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L409)

Upload source: Node.js file path, Blob, or named byte array.

***

### targetColumn?

> `optional` **targetColumn?**: `string`

Defined in: [pipeline.ts:415](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L415)

Name of the target or label column.
