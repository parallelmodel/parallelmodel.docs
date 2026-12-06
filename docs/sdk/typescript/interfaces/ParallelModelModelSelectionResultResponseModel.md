[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionResultResponseModel

Defined in: models.ts:2521

Model Selection Result Response contract used by the ParallelModel SDK.

## Properties

### algorithm\_type?

> `optional` **algorithm\_type?**: `string`

Defined in: models.ts:2527

Identifier of the dataset generation or loading algorithm.

***

### artifact\_archive?

> `optional` **artifact\_archive?**: `string`

Defined in: models.ts:2541

Archive information reported for the job artifacts.

***

### artifact\_files?

> `optional` **artifact\_files?**: `string`[]

Defined in: models.ts:2543

Paths of the files included in the generated artifact.

***

### artifact\_format?

> `optional` **artifact\_format?**: `string`

Defined in: models.ts:2539

Format of the generated artifact.

***

### effective\_params?

> `optional` **effective\_params?**: [`ParallelModelModelSelectionResultEffectiveParamsModel`](ParallelModelModelSelectionResultEffectiveParamsModel.md)

Defined in: models.ts:2531

Effective params reported by the API or worker.

***

### execution?

> `optional` **execution?**: [`ParallelModelModelSelectionResultExecutionModel`](ParallelModelModelSelectionResultExecutionModel.md)

Defined in: models.ts:2525

Execution reported by the API or worker.

***

### jobId?

> `optional` **jobId?**: `string`

Defined in: models.ts:2523

UUID of the remote job.

***

### learned?

> `optional` **learned?**: [`ParallelModelModelSelectionResultLearnedModel`](ParallelModelModelSelectionResultLearnedModel.md)

Defined in: models.ts:2533

Learned reported by the API or worker.

***

### runtime?

> `optional` **runtime?**: [`ParallelModelModelSelectionResultRuntimeModel`](ParallelModelModelSelectionResultRuntimeModel.md)

Defined in: models.ts:2537

Runtime reported by the API or worker.

***

### stats?

> `optional` **stats?**: [`ParallelModelModelSelectionResultStatsModel`](ParallelModelModelSelectionResultStatsModel.md)

Defined in: models.ts:2529

Stats reported by the API or worker.

***

### warnings?

> `optional` **warnings?**: `unknown`[]

Defined in: models.ts:2535

Warnings reported by the API or worker.
