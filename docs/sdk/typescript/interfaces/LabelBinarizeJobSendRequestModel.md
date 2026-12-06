[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LabelBinarizeJobSendRequestModel

Defined in: [models.ts:4633](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4633)

Request contract for submitting a Label Binarize job.

## Properties

### input

> **input**: [`LabelBinarizeJobSendRequestModel_LabelBinarizeInputModel`](LabelBinarizeJobSendRequestModel_LabelBinarizeInputModel.md)

Defined in: [models.ts:4635](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4635)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4637](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4637)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4639](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4639)

Requested server-side execution timeout, in seconds.
