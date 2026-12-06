[**ParallelModel TypeScript SDK**](../index.md)

***

# Type Alias: PipelineResponseHandler

> **PipelineResponseHandler** = (`event`, `signal`) => `void` \| `Promise`\<`void`\>

Defined in: pipeline.ts:264

Callback invoked with a pipeline response event and the active cancellation signal.

## Parameters

### event

[`PipelineResponseEvent`](../interfaces/PipelineResponseEvent.md)

### signal

`AbortSignal`

## Returns

`void` \| `Promise`\<`void`\>
