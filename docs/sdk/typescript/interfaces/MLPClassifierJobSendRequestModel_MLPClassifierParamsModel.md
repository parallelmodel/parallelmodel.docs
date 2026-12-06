[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPClassifierJobSendRequestModel\_MLPClassifierParamsModel

Defined in: [models.ts:275](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L275)

MLP Classifier params configuration supplied in the job request.

## Properties

### hidden\_layer\_sizes

> **hidden\_layer\_sizes**: `number`[]

Defined in: [models.ts:277](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L277)

Number of neurons in each hidden layer.

***

### max\_iter

> **max\_iter**: `number`

Defined in: [models.ts:281](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L281)

Maximum number of algorithm iterations.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:283](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L283)

Random seed used to control reproducibility.

***

### solver

> **solver**: `string`

Defined in: [models.ts:279](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L279)

Optimization solver identifier.
