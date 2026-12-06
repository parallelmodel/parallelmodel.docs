[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PipelineCallbacks

Defined in: pipeline.ts:266

Optional global or step-specific hooks for responses, lifecycle completion and errors.

## Properties

### onDownload?

> `optional` **onDownload?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:282

Callback invoked for download responses.

***

### onError?

> `optional` **onError?**: (`failure`, `signal`) => `void` \| `Promise`\<`void`\>

Defined in: pipeline.ts:290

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

Defined in: pipeline.ts:278

Callback invoked for extract responses.

***

### onInspect?

> `optional` **onInspect?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:284

Callback invoked for inspect responses.

***

### onLogs?

> `optional` **onLogs?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:274

Callback invoked for logs responses.

***

### onPredict?

> `optional` **onPredict?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:286

Callback invoked for predict responses.

***

### onResponse?

> `optional` **onResponse?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:268

Callback invoked for every recorded response.

***

### onResult?

> `optional` **onResult?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:276

Callback invoked for result responses.

***

### onSend?

> `optional` **onSend?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:270

Callback invoked for send responses.

***

### onStatus?

> `optional` **onStatus?**: [`PipelineResponseHandler`](../type-aliases/PipelineResponseHandler.md)

Defined in: pipeline.ts:272

Callback invoked for status responses.

***

### onStepCompleted?

> `optional` **onStepCompleted?**: (`step`, `signal`) => `void` \| `Promise`\<`void`\>

Defined in: pipeline.ts:288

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

Defined in: pipeline.ts:280

Callback invoked for upload responses.
