[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PredictJobSendRequestModel\_PredictInputModel

Defined in: models.ts:624

Predict input configuration supplied in the job request.

## Properties

### data\_type

> **data\_type**: `string`

Defined in: models.ts:636

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:634

Ordered names of input feature columns.

***

### inference\_type

> **inference\_type**: `string`

Defined in: models.ts:632

Requested prediction, probability, decision-function or transformation operation.

***

### input\_layout?

> `optional` **input\_layout?**: `string`

Defined in: models.ts:638

Layout identifier describing how inference input is arranged.

***

### input\_values

> **input\_values**: `Record`\<`string`, `unknown`\>[]

Defined in: models.ts:630

Values supplied for inference.

***

### model\_blob\_id

> **model\_blob\_id**: `string`

Defined in: models.ts:626

Blob identifier of the trained model.

***

### model\_file\_path?

> `optional` **model\_file\_path?**: `string` \| `null`

Defined in: models.ts:628

Optional model file path in the prediction request contract.
