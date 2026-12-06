[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineOptions

Defined in: [pipeline.ts:196](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L196)

Execution, polling, timeout, encryption-key resolution and diagnostic settings for a pipeline.

## Properties

### allowIndependentPartitionFitForDiagnostics?

> `optional` **allowIndependentPartitionFitForDiagnostics?**: `boolean`

Defined in: [pipeline.ts:228](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L228)

Explicitly permits separate fitting of train and test transformations in non-Training modes.

***

### apiTimeout?

> `optional` **apiTimeout?**: `number`

Defined in: [pipeline.ts:210](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L210)

Timeout for individual API calls in milliseconds; defaults to 300000.

***

### computeSize

> **computeSize**: `string`

Defined in: [pipeline.ts:202](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L202)

Compute-size identifier used in the job request header.

***

### confirmTrainingEvaluationContract?

> `optional` **confirmTrainingEvaluationContract?**: `boolean`

Defined in: [pipeline.ts:230](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L230)

Explicit confirmation required before a Training-mode result is marked evaluation-ready.

***

### datasetInspection?

> `optional` **datasetInspection?**: [`PipelineDatasetInspectionOptions`](PipelineDatasetInspectionOptions.md)

Defined in: [pipeline.ts:200](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L200)

Settings for inspecting the dataset after acquisition.

***

### defaultOutputKeyReference

> **defaultOutputKeyReference**: `string`

Defined in: [pipeline.ts:206](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L206)

Default encryption-key reference for output artifacts.

***

### extractTimeout?

> `optional` **extractTimeout?**: `number`

Defined in: [pipeline.ts:220](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L220)

Artifact extraction retry budget in milliseconds; defaults to 300000.

***

### logMaxAttempts?

> `optional` **logMaxAttempts?**: `number`

Defined in: [pipeline.ts:226](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L226)

Maximum attempts to retrieve logs; defaults to 10.

***

### logTimeout?

> `optional` **logTimeout?**: `number`

Defined in: [pipeline.ts:216](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L216)

Log retrieval retry budget in milliseconds; defaults to 300000.

***

### minSendInterval?

> `optional` **minSendInterval?**: `number`

Defined in: [pipeline.ts:224](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L224)

Minimum spacing between submissions on the pipeline client in milliseconds; defaults to 12000.

***

### mode?

> `optional` **mode?**: [`PipelineMode`](../enumerations/PipelineMode.md)

Defined in: [pipeline.ts:198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L198)

Pipeline execution mode; defaults to Training.

***

### overallTimeout?

> `optional` **overallTimeout?**: `number`

Defined in: [pipeline.ts:222](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L222)

Optional overall pipeline timeout in milliseconds.

***

### pollingInterval?

> `optional` **pollingInterval?**: `number`

Defined in: [pipeline.ts:212](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L212)

Delay between job-status polls in milliseconds; defaults to 30000.

***

### resolveEncryptionKey

> **resolveEncryptionKey**: (`reference`) => `string`

Defined in: [pipeline.ts:204](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L204)

Callback that resolves a key reference to the actual encryption key.

#### Parameters

##### reference

`string`

#### Returns

`string`

***

### resultTimeout?

> `optional` **resultTimeout?**: `number`

Defined in: [pipeline.ts:218](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L218)

Result retrieval retry budget in milliseconds; defaults to 300000.

***

### statusTimeout?

> `optional` **statusTimeout?**: `number`

Defined in: [pipeline.ts:214](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L214)

Job-status waiting budget in milliseconds; defaults to 600000.

***

### stepOutputKeyReferences?

> `optional` **stepOutputKeyReferences?**: `Record`\<`string`, `string`\>

Defined in: [pipeline.ts:208](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L208)

Optional output key references indexed by generated step name.
