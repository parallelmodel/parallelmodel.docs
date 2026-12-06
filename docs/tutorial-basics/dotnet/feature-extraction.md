---
title: "08 \u00b7 CountVectorizer: feature extraction"
sidebar_position: 8
---

CountVectorizer learns a vocabulary from documents.csv; select the text column. The output columns depend on the vocabulary. Do not assume the target is retained.

Create `Workbench.FeatureExtraction.cs`. The request uses the actual SDK nested DTOs. `SendAsync` reads the input blob with the first key and encrypts the output with the second key.

```csharp
using ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static CountVectorizerJobSendRequestModel VectorizeRequest(Guid blob, string textColumn, string outputName) => new()
    {
        Input = new() { InputBlobId = blob, ClassifierType = "CountVectorizer",
            ClassifierParams = new() { NgramRange = [1, 1], MinDf = 1, Lowercase = true },
            TextColumn = textColumn, FileFormat = "csv", Evaluation = new() { TestSize = 0.2, RandomState = 42, Shuffle = true }, GenerateGraphs = false },
        Output = new() { Name = outputName, Tags = ["tutorial"] }, RequestTimeoutSeconds = 300
    };

    public async Task<JobOutput> VectorizeAsync(Guid blob, string textColumn, CancellationToken ct, string? artifact = null)
    {
        var request = VectorizeRequest(blob, textColumn, Name("vectorize"));
        var api = client.FeatureExtractionClient;
        var sent = await api.SendAsync(model, request, size, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, artifact is null ? [] : [artifact]);
        return output;
    }
}
```

First run with no `artifact` to inspect the returned `files` list. To extract, use a real basename from that manifest. Avoid resubmitting just to extract: use the module's `ExtractAsync` with the returned job ID and full listed path, e.g. in a trusted console session:

```csharp
// Use a previously completed job and exact manifest path.
// Inside Workbench, with jobId, path and ct supplied:
var extracted = await client.FeatureExtractionClient.ExtractAsync(model, jobId, path, size, key, key,
    timeout: HttpTimeout, cancellationToken: ct);
```

For the console or HTTP API, use the `read-job` command from [job lifecycle](./job-lifecycle.md#inspect-or-extract-an-existing-completed-job) with the original job ID, module name and exact artifact path. The optional `artifact` argument extracts during a new run only when the filename is known in advance. Do not use a guessed output schema.

Save the following JSON as a command file or POST it to `/api/steps`:

```json
{
  "operation": "vectorize",
  "blob": "YOUR-DATASET-BLOB",
  "textColumn": "text"
}
```
