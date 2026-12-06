[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchDictionaryLearningJobSendRequestModel\_MiniBatchDictionaryLearningEvaluationModel

Defined in: [models.ts:7891](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7891)

Mini Batch Dictionary Learning evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:7895](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7895)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:7897](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7897)

Whether samples are shuffled before splitting.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:7893](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7893)

Requested size or proportion of the test partition.
