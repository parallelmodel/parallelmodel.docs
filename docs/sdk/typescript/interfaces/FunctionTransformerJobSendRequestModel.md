[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FunctionTransformerJobSendRequestModel

Defined in: [models.ts:4701](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4701)

Request contract for submitting a Function Transformer job.

## Properties

### input

> **input**: [`FunctionTransformerJobSendRequestModel_FunctionTransformerInputModel`](FunctionTransformerJobSendRequestModel_FunctionTransformerInputModel.md)

Defined in: [models.ts:4703](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4703)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4705](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4705)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4707](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4707)

Requested server-side execution timeout, in seconds.
