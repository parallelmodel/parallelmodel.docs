[**ParallelModel TypeScript SDK**](../index.md)

***

# Enumeration: PipelineMode

Defined in: [pipeline.ts:6](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L6)

Execution modes governing allowed steps and evaluation readiness.

## Enumeration Members

### DiagnosticTraining

> **DiagnosticTraining**: `"DiagnosticTraining"`

Defined in: [pipeline.ts:12](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L12)

Training mode intended for diagnostic runs, including explicitly enabled independent partition fitting.

***

### PreparationOnly

> **PreparationOnly**: `"PreparationOnly"`

Defined in: [pipeline.ts:10](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L10)

Dataset preparation without training or prediction; transformations require diagnostic opt-in.

***

### Training

> **Training**: `"Training"`

Defined in: [pipeline.ts:8](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L8)

Standard training mode; independent partition fitting is prohibited.
