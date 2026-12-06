[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetResultResponseModel\_RuntimeModel

Defined in: [models.ts:1984](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1984)

Dataset Result Response Model Runtime contract used by the ParallelModel SDK.

## Properties

### captured\_at\_utc?

> `optional` **captured\_at\_utc?**: `string` \| `null`

Defined in: [models.ts:1986](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1986)

Captured at utc reported by the API or worker.

***

### environment?

> `optional` **environment?**: [`ParallelModelDatasetResultResponseModel_EnvironmentModel`](ParallelModelDatasetResultResponseModel_EnvironmentModel.md) \| `null`

Defined in: [models.ts:1992](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1992)

Environment reported by the API or worker.

***

### packages?

> `optional` **packages?**: `Record`\<`string`, `string`\> \| `null`

Defined in: [models.ts:1990](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1990)

Packages reported by the API or worker.

***

### python?

> `optional` **python?**: [`ParallelModelDatasetResultResponseModel_PythonModel`](ParallelModelDatasetResultResponseModel_PythonModel.md) \| `null`

Defined in: [models.ts:1988](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1988)

Python reported by the API or worker.
