[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelFeatureSelectionStatusResponseModel\_Error

Defined in: [models.ts:6235](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6235)

Error variant of the Feature Selection Status Response contract.

## Properties

### detail?

> `optional` **detail?**: `string`

Defined in: [models.ts:6243](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6243)

Detail reported by the API or worker.

***

### error\_code?

> `optional` **error\_code?**: `string` \| `null`

Defined in: [models.ts:6241](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6241)

Error code reported by the API or worker.

***

### ok?

> `optional` **ok?**: `boolean`

Defined in: [models.ts:6239](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6239)

Whether the operation or HTTP response indicates success.

***

### status\_code?

> `optional` **status\_code?**: `number`

Defined in: [models.ts:6237](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6237)

Status code reported by the API or worker.

***

### trace\_id?

> `optional` **trace\_id?**: `string` \| `null`

Defined in: [models.ts:6245](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6245)

Trace id reported by the API or worker.
