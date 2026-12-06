[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionResultStatsModel

Defined in: [models.ts:2564](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2564)

Model Selection Result Stats contract used by the ParallelModel SDK.

## Properties

### column\_count?

> `optional` **column\_count?**: `number`

Defined in: [models.ts:2568](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2568)

Number of dataset columns reported.

***

### feature\_columns?

> `optional` **feature\_columns?**: `string`[]

Defined in: [models.ts:2576](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2576)

Ordered names of input feature columns.

***

### feature\_count?

> `optional` **feature\_count?**: `number`

Defined in: [models.ts:2570](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2570)

Number of feature columns reported.

***

### file\_format?

> `optional` **file\_format?**: `string`

Defined in: [models.ts:2580](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2580)

Format of the input dataset file.

***

### metrics?

> `optional` **metrics?**: [`ParallelModelModelSelectionResultMetricsModel`](ParallelModelModelSelectionResultMetricsModel.md)

Defined in: [models.ts:2584](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2584)

Evaluation metrics reported by the worker.

***

### row\_count?

> `optional` **row\_count?**: `number`

Defined in: [models.ts:2566](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2566)

Number of dataset rows reported.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[]

Defined in: [models.ts:2578](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2578)

Names of target or label columns.

***

### task\_type?

> `optional` **task\_type?**: `string`

Defined in: [models.ts:2582](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2582)

Task type value for this contract.

***

### test\_row\_count?

> `optional` **test\_row\_count?**: `number`

Defined in: [models.ts:2574](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2574)

Test row count value for this contract.

***

### training\_row\_count?

> `optional` **training\_row\_count?**: `number`

Defined in: [models.ts:2572](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2572)

Training row count value for this contract.
