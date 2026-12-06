[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelPipeline

Defined in: [pipeline.ts:700](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L700)

Executes ordered dataset acquisition, selection, optional diagnostic transformations, training and optional inference.

## Remarks

Transformations currently fit train and test partitions separately and are restricted to explicitly enabled diagnostic execution.

## Constructors

### Constructor

> **new ParallelModelPipeline**(`client`, `owner`, `modelId`, `options`, `initial?`): `ParallelModelPipeline`

Defined in: [pipeline.ts:711](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L711)

Creates a ParallelModelPipeline instance.

#### Parameters

##### client

[`ParallelModelClient`](ParallelModelClient.md)

Parent ParallelModel SDK client.

##### owner

[`ParallelModelPipelineClient`](ParallelModelPipelineClient.md)

Pipeline client coordinating submission spacing.

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### options

[`PipelineOptions`](../interfaces/PipelineOptions.md)

Execution settings and encryption-key resolver.

##### initial?

[`PipelineDatasetReference`](../interfaces/PipelineDatasetReference.md)

Optional existing dataset reference.

#### Returns

`ParallelModelPipeline`

## Methods

### configure()

> **configure**(...`steps`): `ParallelModelPipeline`

Defined in: [pipeline.ts:720](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L720)

Validates and sets the ordered pipeline steps, prepending the supplied initial dataset when present.

#### Parameters

##### steps

...[`IPipelineStep`](../interfaces/IPipelineStep.md)[]

Ordered pipeline steps or their execution results.

#### Returns

`ParallelModelPipeline`

The same pipeline instance for fluent configuration.

#### Remarks

Exactly one dataset and selection step must come first. Training modes require a trainer; prediction, if present, must be last.

***

### runAsync()

> **runAsync**(`callbacks?`, `signal?`): `Promise`\<[`PipelineRunResult`](../interfaces/PipelineRunResult.md)\>

Defined in: [pipeline.ts:731](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L731)

Executes the configured steps, polls remote jobs, extracts artifacts and reports the outcome through results and optional callbacks.

#### Parameters

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`PipelineRunResult`](../interfaces/PipelineRunResult.md)\>

The run result, including terminal status, step results and any recorded failure.

#### Remarks

A remote failure is recorded in the run result. Invalid configuration or callback failures may reject. Aborting local execution does not itself cancel a remote job.
