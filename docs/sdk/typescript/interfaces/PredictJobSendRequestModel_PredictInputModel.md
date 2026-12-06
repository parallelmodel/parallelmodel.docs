[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PredictJobSendRequestModel\_PredictInputModel

Defined in: [models.ts:624](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L624)

Predict input configuration supplied in the job request.

## Properties

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:636](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L636)

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:634](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L634)

Ordered names of input feature columns.

***

### inference\_type

> **inference\_type**: `string`

Defined in: [models.ts:632](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L632)

Requested prediction, probability, decision-function or transformation operation.

***

### input\_layout?

> `optional` **input\_layout?**: `string`

Defined in: [models.ts:638](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L638)

Layout identifier describing how inference input is arranged.

***

### input\_values

> **input\_values**: `Record`\<`string`, `unknown`\>[]

Defined in: [models.ts:630](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L630)

Values supplied for inference.

***

### model\_blob\_id

> **model\_blob\_id**: `string`

Defined in: [models.ts:626](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L626)

Blob identifier of the trained model.

***

### model\_file\_path?

> `optional` **model\_file\_path?**: `string` \| `null`

Defined in: [models.ts:628](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L628)

Optional model file path in the prediction request contract.
