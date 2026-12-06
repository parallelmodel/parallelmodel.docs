[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SparseRandomProjectionJobSendRequestModel\_SparseRandomProjectionEvaluationModel

Defined in: [models.ts:7941](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7941)

Sparse Random Projection evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:7945](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7945)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:7947](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7947)

Whether samples are shuffled before splitting.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:7943](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7943)

Requested size or proportion of the test partition.
