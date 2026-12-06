[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ValidationCurveJobSendRequestModel

Defined in: [models.ts:3332](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3332)

Request contract for submitting a Validation Curve job.

## Properties

### input

> **input**: [`ValidationCurveJobSendRequestModel_ValidationCurveInputModel`](ValidationCurveJobSendRequestModel_ValidationCurveInputModel.md)

Defined in: [models.ts:3334](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3334)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3336](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3336)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3338](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3338)

Requested server-side execution timeout, in seconds.
