[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelPipelineClient

Defined in: [pipeline.ts:670](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L670)

Creates configurable pipelines and coordinates submission spacing across runs on this client.

## Constructors

### Constructor

> **new ParallelModelPipelineClient**(`client`): `ParallelModelPipelineClient`

Defined in: [pipeline.ts:676](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L676)

Creates a ParallelModelPipelineClient instance.

#### Parameters

##### client

[`ParallelModelClient`](ParallelModelClient.md)

Parent ParallelModel SDK client.

#### Returns

`ParallelModelPipelineClient`

## Methods

### create()

> **create**(`input`, `options`): [`ParallelModelPipeline`](ParallelModelPipeline.md)

Defined in: [pipeline.ts:684](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L684)

Creates a pipeline for a model identifier or a model with an existing dataset reference.

#### Parameters

##### input

`string` \| [`PipelineInput`](../interfaces/PipelineInput.md)

Model UUID or a model and existing dataset reference.

##### options

[`PipelineOptions`](../interfaces/PipelineOptions.md)

Execution settings and encryption-key resolver.

#### Returns

[`ParallelModelPipeline`](ParallelModelPipeline.md)

A new pipeline instance ready for configuration.

***

### waitForSend()

> **waitForSend**(`interval`, `signal`): `Promise`\<`void`\>

Defined in: [pipeline.ts:692](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L692)

Serializes submission timing and waits until the minimum send interval has elapsed.

#### Parameters

##### interval

`number`

Minimum time between submissions in milliseconds.

##### signal

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the next submission may proceed.
