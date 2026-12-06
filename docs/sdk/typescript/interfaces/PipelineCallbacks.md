[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineCallbacks

Defined in: [pipeline.ts:266](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L266)

Optional global or step-specific hooks for responses, lifecycle completion and errors.

## Properties

### onDownload?

> `optional` **onDownload?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:282](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L282)

Callback invoked for download responses.

***

### onError?

> `optional` **onError?**: (`failure`, `signal`) => `void` \| `Promise`\<`void`\>

Defined in: [pipeline.ts:290](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L290)

Callback invoked when a pipeline failure is reported.

#### Parameters

##### failure

[`PipelineFailure`](PipelineFailure.md)

##### signal

`AbortSignal`

#### Returns

`void` \| `Promise`\<`void`\>

***

### onExtract?

> `optional` **onExtract?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L278)

Callback invoked for extract responses.

***

### onInspect?

> `optional` **onInspect?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:284](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L284)

Callback invoked for inspect responses.

***

### onLogs?

> `optional` **onLogs?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L274)

Callback invoked for logs responses.

***

### onPredict?

> `optional` **onPredict?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:286](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L286)

Callback invoked for predict responses.

***

### onResponse?

> `optional` **onResponse?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:268](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L268)

Callback invoked for every recorded response.

***

### onResult?

> `optional` **onResult?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L276)

Callback invoked for result responses.

***

### onSend?

> `optional` **onSend?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:270](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L270)

Callback invoked for send responses.

***

### onStatus?

> `optional` **onStatus?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:272](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L272)

Callback invoked for status responses.

***

### onStepCompleted?

> `optional` **onStepCompleted?**: (`step`, `signal`) => `void` \| `Promise`\<`void`\>

Defined in: [pipeline.ts:288](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L288)

Callback invoked after a step completes.

#### Parameters

##### step

[`PipelineStepResult`](PipelineStepResult.md)

##### signal

`AbortSignal`

#### Returns

`void` \| `Promise`\<`void`\>

***

### onUpload?

> `optional` **onUpload?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: [pipeline.ts:280](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L280)

Callback invoked for upload responses.
