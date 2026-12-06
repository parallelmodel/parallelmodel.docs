[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionResultEffectiveParamsModel

Defined in: [models.ts:2592](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2592)

Model Selection Result Effective Params contract used by the ParallelModel SDK.

## Properties

### classifier?

> `optional` **classifier?**: `boolean` \| `null`

Defined in: [models.ts:2604](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2604)

Classifier parameter.

***

### cv?

> `optional` **cv?**: `number` \| `null`

Defined in: [models.ts:2596](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2596)

Cross-validation configuration or number of folds.

***

### estimator?

> `optional` **estimator?**: [`ParallelModelModelSelectionResultEstimatorModel`](ParallelModelModelSelectionResultEstimatorModel.md) \| `null`

Defined in: [models.ts:2594](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2594)

Estimator parameter.

***

### method?

> `optional` **method?**: `string` \| `null`

Defined in: [models.ts:2606](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2606)

HTTP method used for the request.

***

### n\_iter?

> `optional` **n\_iter?**: `number` \| `null`

Defined in: [models.ts:2616](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2616)

Number of algorithm iterations.

***

### n\_jobs?

> `optional` **n\_jobs?**: `number` \| `null`

Defined in: [models.ts:2598](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2598)

Requested or reported number of jobs.

***

### n\_permutations?

> `optional` **n\_permutations?**: `number` \| `null`

Defined in: [models.ts:2628](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2628)

Requested or reported number of permutations.

***

### n\_repeats?

> `optional` **n\_repeats?**: `number` \| `null`

Defined in: [models.ts:2630](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2630)

Requested or reported number of repeats.

***

### n\_splits?

> `optional` **n\_splits?**: `number` \| `null`

Defined in: [models.ts:2620](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2620)

Number of cross-validation splits.

***

### p?

> `optional` **p?**: `number` \| `null`

Defined in: [models.ts:2626](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2626)

P parameter.

***

### param\_distributions?

> `optional` **param\_distributions?**: `Record`\<`string`, `unknown`\> \| `null`

Defined in: [models.ts:2614](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2614)

Param distributions parameter.

***

### param\_grid?

> `optional` **param\_grid?**: `Record`\<`string`, `unknown`\> \| `null`

Defined in: [models.ts:2612](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2612)

Param grid parameter.

***

### param\_name?

> `optional` **param\_name?**: `string` \| `null`

Defined in: [models.ts:2600](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2600)

Param name parameter.

***

### param\_range?

> `optional` **param\_range?**: `number`[] \| `null`

Defined in: [models.ts:2602](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2602)

Param range parameter.

***

### random\_state?

> `optional` **random\_state?**: `number` \| `null`

Defined in: [models.ts:2618](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2618)

Random seed used to control reproducibility.

***

### response\_method?

> `optional` **response\_method?**: `string` \| `null`

Defined in: [models.ts:2610](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2610)

Response method parameter.

***

### shuffle?

> `optional` **shuffle?**: `boolean` \| `null`

Defined in: [models.ts:2622](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2622)

Whether samples are shuffled before splitting.

***

### store\_cv\_results?

> `optional` **store\_cv\_results?**: `boolean` \| `null`

Defined in: [models.ts:2638](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2638)

Store cv results parameter.

***

### stratify?

> `optional` **stratify?**: `boolean` \| `null`

Defined in: [models.ts:2634](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2634)

Whether or how the split is stratified, as specified by this contract.

***

### test\_size?

> `optional` **test\_size?**: `number` \| `null`

Defined in: [models.ts:2632](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2632)

Requested size or proportion of the test partition.

***

### threshold?

> `optional` **threshold?**: `number` \| `null`

Defined in: [models.ts:2608](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2608)

Threshold parameter.

***

### thresholds?

> `optional` **thresholds?**: `number` \| `null`

Defined in: [models.ts:2636](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2636)

Thresholds parameter.

***

### train\_sizes?

> `optional` **train\_sizes?**: `number`[] \| `null`

Defined in: [models.ts:2624](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2624)

Train sizes parameter.
