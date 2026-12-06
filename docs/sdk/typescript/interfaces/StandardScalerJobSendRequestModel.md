[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StandardScalerJobSendRequestModel

Defined in: [models.ts:4736](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4736)

Request contract for submitting a Standard Scaler job.

## Properties

### input

> **input**: [`StandardScalerJobSendRequestModel_StandardScalerInputModel`](StandardScalerJobSendRequestModel_StandardScalerInputModel.md)

Defined in: [models.ts:4738](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4738)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4740](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4740)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4742](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4742)

Requested server-side execution timeout, in seconds.
