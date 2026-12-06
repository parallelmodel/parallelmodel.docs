---
title: "10 \u00b7 GaussianRandomProjection: random projection"
sidebar_position: 10
---

Project two numeric features into one component. NComponents is a JsonElement in this SDK. The request has no target property, so inspect whether the resulting artifact retains labels.

Create `Workbench.RandomProjection.cs`. The request uses the actual SDK nested DTOs. `SendAsync` reads the input blob with the first key and encrypts the output with the second key.

```csharp
using ParallelModel.Sdk.ML.RandomProjection.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static GaussianRandomProjectionJobSendRequestModel ProjectRequest(Guid blob, string[] features, string outputName) => new()
    {
        Input = new() { InputBlobId = blob, ClassifierType = "GaussianRandomProjection",
            ClassifierParams = new() { NComponents = JsonSerializer.SerializeToElement(1), Eps = 0.1, ComputeInverseComponents = false, RandomState = 42 },
            DataType = "numeric", FeatureColumns = [..features], FileFormat = "csv",
            Evaluation = new() { TestSize = 0.2, RandomState = 42, Shuffle = true }, GenerateGraphs = false },
        Output = new() { Name = outputName, Tags = ["tutorial"] }, RequestTimeoutSeconds = 300
    };

    public async Task<JobOutput> ProjectAsync(Guid blob, string[] features, CancellationToken ct, string? artifact = null)
    {
        var request = ProjectRequest(blob, features, Name("project"));
        var api = client.RandomProjectionClient;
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
var extracted = await client.RandomProjectionClient.ExtractAsync(model, jobId, path, size, key, key,
    timeout: HttpTimeout, cancellationToken: ct);
```

For the console or HTTP API, use the `read-job` command from [job lifecycle](./job-lifecycle.md#inspect-or-extract-an-existing-completed-job) with the original job ID, module name and exact artifact path. The optional `artifact` argument extracts during a new run only when the filename is known in advance. Do not use a guessed output schema.

Save the following JSON as a command file or POST it to `/api/steps`:

```json
{
  "operation": "project",
  "blob": "YOUR-DATASET-BLOB",
  "features": [
    "x1",
    "x2"
  ]
}
```
