[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IsotonicRegressionJobSendRequestModel

Defined in: [models.ts:760](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L760)

Request contract for submitting a Isotonic Regression job.

## Properties

### input

> **input**: [`IsotonicRegressionJobSendRequestModel_IsotonicRegressionInputModel`](IsotonicRegressionJobSendRequestModel_IsotonicRegressionInputModel.md)

Defined in: [models.ts:762](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L762)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelIsotonicOutputModel`](ParallelModelIsotonicOutputModel.md)

Defined in: [models.ts:764](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L764)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:766](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L766)

Requested server-side execution timeout, in seconds.
