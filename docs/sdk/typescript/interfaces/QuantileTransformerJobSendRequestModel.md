[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: QuantileTransformerJobSendRequestModel

Defined in: [models.ts:4598](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4598)

Request contract for submitting a Quantile Transformer job.

## Properties

### input

> **input**: [`QuantileTransformerJobSendRequestModel_QuantileTransformerInputModel`](QuantileTransformerJobSendRequestModel_QuantileTransformerInputModel.md)

Defined in: [models.ts:4600](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4600)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4602](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4602)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4604](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4604)

Requested server-side execution timeout, in seconds.
