[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetCancelResponseModel\_Error

Defined in: [models.ts:1886](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1886)

Error variant of the Dataset Cancel Response contract.

## Properties

### detail?

> `optional` **detail?**: `string`

Defined in: [models.ts:1894](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1894)

Detail reported by the API or worker.

***

### error\_code?

> `optional` **error\_code?**: `string` \| `null`

Defined in: [models.ts:1892](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1892)

Error code reported by the API or worker.

***

### ok?

> `optional` **ok?**: `boolean`

Defined in: [models.ts:1890](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1890)

Whether the operation or HTTP response indicates success.

***

### status\_code?

> `optional` **status\_code?**: `number`

Defined in: [models.ts:1888](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1888)

Status code reported by the API or worker.

***

### trace\_id?

> `optional` **trace\_id?**: `string` \| `null`

Defined in: [models.ts:1896](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1896)

Trace id reported by the API or worker.
