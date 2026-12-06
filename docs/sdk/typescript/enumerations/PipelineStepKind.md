[**ParallelModel TypeScript SDK**](../index.md)

***

# Enumeration: PipelineStepKind

Defined in: [pipeline.ts:34](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L34)

Categories of pipeline steps used to validate execution order.

## Enumeration Members

### Dataset

> **Dataset**: `"Dataset"`

Defined in: [pipeline.ts:42](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L42)

The complete dataset before partitioning.

***

### Prediction

> **Prediction**: `"Prediction"`

Defined in: [pipeline.ts:44](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L44)

Prediction step kind.

***

### Selection

> **Selection**: `"Selection"`

Defined in: [pipeline.ts:36](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L36)

Selection step kind.

***

### Training

> **Training**: `"Training"`

Defined in: [pipeline.ts:40](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L40)

Standard training mode; independent partition fitting is prohibited.

***

### Transformation

> **Transformation**: `"Transformation"`

Defined in: [pipeline.ts:38](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L38)

Transformation step kind.
