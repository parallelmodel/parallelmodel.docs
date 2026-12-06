[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetResultResponseModel

Defined in: [models.ts:1899](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1899)

Dataset Result Response contract used by the ParallelModel SDK.

## Properties

### algorithm\_type?

> `optional` **algorithm\_type?**: `string` \| `null`

Defined in: [models.ts:1907](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1907)

Identifier of the dataset generation or loading algorithm.

***

### artifact\_archive?

> `optional` **artifact\_archive?**: `string` \| `null`

Defined in: [models.ts:1921](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1921)

Archive information reported for the job artifacts.

***

### artifact\_files?

> `optional` **artifact\_files?**: `string`[] \| `null`

Defined in: [models.ts:1923](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1923)

Paths of the files included in the generated artifact.

***

### artifact\_format?

> `optional` **artifact\_format?**: `string` \| `null`

Defined in: [models.ts:1919](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1919)

Format of the generated artifact.

***

### effective\_params?

> `optional` **effective\_params?**: `Record`\<`string`, `unknown`\> \| `null`

Defined in: [models.ts:1911](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1911)

Effective params reported by the API or worker.

***

### execution?

> `optional` **execution?**: [`ParallelModelDatasetResultResponseModel_ExecutionModel`](ParallelModelDatasetResultResponseModel_ExecutionModel.md) \| `null`

Defined in: [models.ts:1903](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1903)

Execution reported by the API or worker.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: [models.ts:1901](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1901)

UUID of the remote job.

***

### metadata?

> `optional` **metadata?**: [`ParallelModelDatasetResultResponseModel_MetadataModel`](ParallelModelDatasetResultResponseModel_MetadataModel.md) \| `null`

Defined in: [models.ts:1913](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1913)

Metadata reported by the API or worker.

***

### package\_type?

> `optional` **package\_type?**: `string` \| `null`

Defined in: [models.ts:1905](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1905)

Identifier of the package providing the dataset algorithm.

***

### runtime?

> `optional` **runtime?**: [`ParallelModelDatasetResultResponseModel_RuntimeModel`](ParallelModelDatasetResultResponseModel_RuntimeModel.md) \| `null`

Defined in: [models.ts:1917](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1917)

Runtime reported by the API or worker.

***

### stats?

> `optional` **stats?**: [`ParallelModelDatasetResultResponseModel_StatsModel`](ParallelModelDatasetResultResponseModel_StatsModel.md) \| `null`

Defined in: [models.ts:1909](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1909)

Stats reported by the API or worker.

***

### warnings?

> `optional` **warnings?**: `unknown`[] \| `null`

Defined in: [models.ts:1915](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1915)

Warnings reported by the API or worker.
