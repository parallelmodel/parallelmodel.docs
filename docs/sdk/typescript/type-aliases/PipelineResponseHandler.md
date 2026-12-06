[**ParallelModel TypeScript SDK**](../index.md)

***

# Type Alias: PipelineResponseHandler

> **PipelineResponseHandler** = (`event`, `signal`) => `void` \| `Promise`\<`void`\>

Defined in: [pipeline.ts:264](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L264)

Callback invoked with a pipeline response event and the active cancellation signal.

## Parameters

### event

[`PipelineResponseEvent`](../interfaces/PipelineResponseEvent.md)

### signal

`AbortSignal`

## Returns

`void` \| `Promise`\<`void`\>
