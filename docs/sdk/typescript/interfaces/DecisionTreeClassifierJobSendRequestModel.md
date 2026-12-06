[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeClassifierJobSendRequestModel

Defined in: [models.ts:555](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L555)

Request contract for submitting a Decision Tree Classifier job.

## Properties

### input

> **input**: [`DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierInputModel`](DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierInputModel.md)

Defined in: [models.ts:557](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L557)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelTreeOutputModel`](ParallelModelTreeOutputModel.md)

Defined in: [models.ts:559](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L559)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:561](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L561)

Requested server-side execution timeout, in seconds.
