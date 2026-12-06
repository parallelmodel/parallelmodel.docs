[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedKFoldJobSendRequestModel\_StratifiedKFoldAlgorithmParamsModel

Defined in: [models.ts:4009](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4009)

Stratified K Fold algorithm params configuration supplied in the job request.

## Properties

### n\_splits

> **n\_splits**: `number`

Defined in: [models.ts:4011](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4011)

Number of cross-validation splits.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:4015](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4015)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:4013](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4013)

Whether samples are shuffled before splitting.
