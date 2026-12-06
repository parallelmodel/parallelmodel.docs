[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetStatusResponseModel\_Error

Defined in: [models.ts:1854](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1854)

Error variant of the Dataset Status Response contract.

## Properties

### detail?

> `optional` **detail?**: `string`

Defined in: [models.ts:1862](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1862)

Detail reported by the API or worker.

***

### error\_code?

> `optional` **error\_code?**: `string` \| `null`

Defined in: [models.ts:1860](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1860)

Error code reported by the API or worker.

***

### ok?

> `optional` **ok?**: `boolean`

Defined in: [models.ts:1858](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1858)

Whether the operation or HTTP response indicates success.

***

### status\_code?

> `optional` **status\_code?**: `number`

Defined in: [models.ts:1856](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1856)

Status code reported by the API or worker.

***

### trace\_id?

> `optional` **trace\_id?**: `string` \| `null`

Defined in: [models.ts:1864](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1864)

Trace id reported by the API or worker.
