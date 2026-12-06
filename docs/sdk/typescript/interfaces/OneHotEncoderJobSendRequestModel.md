[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OneHotEncoderJobSendRequestModel

Defined in: [models.ts:4668](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4668)

Request contract for submitting a One Hot Encoder job.

## Properties

### input

> **input**: [`OneHotEncoderJobSendRequestModel_OneHotEncoderInputModel`](OneHotEncoderJobSendRequestModel_OneHotEncoderInputModel.md)

Defined in: [models.ts:4670](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4670)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4672](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4672)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4674](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4674)

Requested server-side execution timeout, in seconds.
