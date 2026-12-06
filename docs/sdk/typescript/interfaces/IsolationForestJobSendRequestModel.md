[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IsolationForestJobSendRequestModel

Defined in: [models.ts:902](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L902)

Request contract for submitting a Isolation Forest job.

## Properties

### input

> **input**: [`IsolationForestJobSendRequestModel_IsolationForestInputModel`](IsolationForestJobSendRequestModel_IsolationForestInputModel.md)

Defined in: [models.ts:904](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L904)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:906](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L906)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:908](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L908)

Requested server-side execution timeout, in seconds.
