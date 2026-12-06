[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPRegressorJobSendRequestModel\_MLPRegressorParamsModel

Defined in: [models.ts:349](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L349)

MLP Regressor params configuration supplied in the job request.

## Properties

### hidden\_layer\_sizes

> **hidden\_layer\_sizes**: `number`[]

Defined in: [models.ts:351](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L351)

Number of neurons in each hidden layer.

***

### max\_iter

> **max\_iter**: `number`

Defined in: [models.ts:355](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L355)

Maximum number of algorithm iterations.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:357](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L357)

Random seed used to control reproducibility.

***

### solver

> **solver**: `string`

Defined in: [models.ts:353](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L353)

Optimization solver identifier.
