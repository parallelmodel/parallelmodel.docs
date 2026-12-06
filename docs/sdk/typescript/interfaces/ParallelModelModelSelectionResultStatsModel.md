[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionResultStatsModel

Defined in: models.ts:2564

Model Selection Result Stats contract used by the ParallelModel SDK.

## Properties

### column\_count?

> `optional` **column\_count?**: `number`

Defined in: models.ts:2568

Number of dataset columns reported.

***

### feature\_columns?

> `optional` **feature\_columns?**: `string`[]

Defined in: models.ts:2576

Ordered names of input feature columns.

***

### feature\_count?

> `optional` **feature\_count?**: `number`

Defined in: models.ts:2570

Number of feature columns reported.

***

### file\_format?

> `optional` **file\_format?**: `string`

Defined in: models.ts:2580

Format of the input dataset file.

***

### metrics?

> `optional` **metrics?**: [`ParallelModelModelSelectionResultMetricsModel`](ParallelModelModelSelectionResultMetricsModel.md)

Defined in: models.ts:2584

Evaluation metrics reported by the worker.

***

### row\_count?

> `optional` **row\_count?**: `number`

Defined in: models.ts:2566

Number of dataset rows reported.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[]

Defined in: models.ts:2578

Names of target or label columns.

***

### task\_type?

> `optional` **task\_type?**: `string`

Defined in: models.ts:2582

Task type value for this contract.

***

### test\_row\_count?

> `optional` **test\_row\_count?**: `number`

Defined in: models.ts:2574

Test row count value for this contract.

***

### training\_row\_count?

> `optional` **training\_row\_count?**: `number`

Defined in: models.ts:2572

Training row count value for this contract.
