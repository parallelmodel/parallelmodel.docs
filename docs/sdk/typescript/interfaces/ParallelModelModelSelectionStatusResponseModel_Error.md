[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionStatusResponseModel\_Error

Defined in: [models.ts:2455](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2455)

Error variant of the Model Selection Status Response contract.

## Properties

### detail?

> `optional` **detail?**: `string`

Defined in: [models.ts:2463](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2463)

Detail reported by the API or worker.

***

### error\_code?

> `optional` **error\_code?**: `string` \| `null`

Defined in: [models.ts:2461](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2461)

Error code reported by the API or worker.

***

### ok?

> `optional` **ok?**: `boolean`

Defined in: [models.ts:2459](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2459)

Whether the operation or HTTP response indicates success.

***

### status\_code?

> `optional` **status\_code?**: `number`

Defined in: [models.ts:2457](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2457)

Status code reported by the API or worker.

***

### trace\_id?

> `optional` **trace\_id?**: `string` \| `null`

Defined in: [models.ts:2465](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2465)

Trace id reported by the API or worker.
