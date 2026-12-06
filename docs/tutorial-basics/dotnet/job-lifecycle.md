---
title: "02 \u00b7 Submit, monitor, retrieve and extract"
sidebar_position: 2
---

A standalone operation is a remote job, not an in-process scikit-learn call. Submit once, capture `job_id`, poll status, read logs, retrieve the result manifest and extract the exact listed artifact. The SDK returns a mix of typed DTOs and `JsonElement`; the helper normalises them using their JSON attributes. Do not assume a 2xx submission means training succeeded.

| Operation | Purpose |
| --- | --- |
| `SendAsync` | Queues a job and returns an ID |
| `StatusAsync` | Poll until terminal success or failure |
| `LogAsync` | Inspect remote worker diagnostics |
| `ResultAsync` | Get manifest and metrics |
| `ExtractAsync` | Write a file from the archive to its own blob |
| `CancelAsync` | Request remote cancellation when supported |

Create `Workbench.Jobs.cs`:

```csharp
using System.Text.Json;

namespace Tutorial;

public sealed record JobOutput(Guid JobId, string[] Files, Dictionary<string, Guid> Extracted);

public sealed partial class Workbench
{
    private static JsonElement Json(object value) => value is JsonElement element
        ? element : JsonSerializer.SerializeToElement(value, value.GetType());

    private static JsonElement Payload(JsonElement value)
    {
        for (int i = 0; i < 5 && value.ValueKind == JsonValueKind.Object; i++)
        {
            if ((value.TryGetProperty("status_code", out var code) ||
                 value.TryGetProperty("statusCode", out code)) &&
                code.ValueKind == JsonValueKind.Number && code.TryGetInt32(out int status) && status >= 400)
                throw new InvalidOperationException($"Remote status {status}");
            if (value.TryGetProperty("ok", out var ok) && ok.ValueKind == JsonValueKind.False)
                throw new InvalidOperationException("Remote operation failed");
            if ((value.TryGetProperty("response", out var next) ||
                 value.TryGetProperty("data", out next)) && next.ValueKind == JsonValueKind.Object)
                value = next;
            else break;
        }
        return value;
    }

    private static Guid Id(JsonElement value, params string[] names)
    {
        value = Payload(value);
        foreach (var name in names)
            if (value.TryGetProperty(name, out var field) && field.ValueKind == JsonValueKind.String &&
                field.TryGetGuid(out var id) && id != Guid.Empty) return id;
        throw new InvalidOperationException("Missing response identifier: " + names[0]);
    }

    private static string[] ArtifactPaths(JsonElement value)
    {
        var paths = new HashSet<string>(StringComparer.Ordinal);
        void Walk(JsonElement item)
        {
            if (item.ValueKind == JsonValueKind.Object)
            {
                foreach (var property in item.EnumerateObject())
                    if (property.Name is "artifact_files" or "artifactFiles")
                    {
                        if (property.Value.ValueKind == JsonValueKind.Null) continue;
                        foreach (var path in property.Value.EnumerateArray())
                            paths.Add(path.GetString() ?? throw new InvalidOperationException("Invalid artifact"));
                    }
                    else Walk(property.Value);
            }
            else if (item.ValueKind == JsonValueKind.Array)
                foreach (var child in item.EnumerateArray()) Walk(child);
        }
        Walk(Payload(value));
        return paths.OrderBy(x => x, StringComparer.Ordinal).ToArray();
    }

    private static string FileName(string path) => path.Replace('\\', '/').Split('/')[^1];
    private static string RequireArtifact(string[] paths, string name) =>
        paths.Contains(name, StringComparer.Ordinal) ? name :
        paths.Single(p => FileName(p).Equals(name, StringComparison.OrdinalIgnoreCase));

    private async Task<(Guid JobId, JsonElement Result, string[] Files)> FinishAsync(
        object sent, Func<Guid, CancellationToken, Task<object>> status,
        Func<Guid, CancellationToken, Task<object>> logs,
        Func<Guid, CancellationToken, Task<object>> result, CancellationToken ct)
    {
        var id = Id(Json(sent), "job_id", "jobId");
        Console.Error.WriteLine($"Submitted job {id}");
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(ct);
        limit.CancelAfter(TimeSpan.FromMinutes(15));
        while (true)
        {
            var state = Payload(Json(await status(id, limit.Token)))
                .GetProperty("status").GetString()?.Trim().ToLowerInvariant();
            Console.Error.WriteLine($"{id}: {state}");
            if (state is "success" or "succeeded" or "completed") break;
            if (state is "error" or "failed" or "cancelled" or "canceled" or "deadletter" or
                "dead-letter" or "dead-lettered" or "deadlettered" or "dead_letter" or "dead_lettered")
                throw new InvalidOperationException($"Job {id} ended: {state}");
            await Task.Delay(TimeSpan.FromSeconds(15), limit.Token);
        }
        // Fetch logs for a completed job. Inspect them in a trusted debugger, not in a public response.
        _ = await logs(id, limit.Token);
        var manifest = Json(await result(id, limit.Token));
        return (id, manifest, ArtifactPaths(manifest));
    }

    private static async Task<JobOutput> ExtractAsync(
        (Guid JobId, JsonElement Result, string[] Files) job,
        Func<Guid, string, CancellationToken, Task<object>> extract,
        CancellationToken ct, params string[] names)
    {
        var extracted = new Dictionary<string, Guid>();
        foreach (string name in names)
        {
            string path = RequireArtifact(job.Files, name);
            var response = Payload(Json(await extract(job.JobId, path, ct)));
            if ((response.TryGetProperty("upload_status_code", out var code) ||
                 response.TryGetProperty("uploadStatusCode", out code)) && code.ValueKind == JsonValueKind.Number && code.TryGetInt32(out int status) && status >= 400)
                throw new InvalidOperationException("Artifact upload failed");
            if (response.TryGetProperty("status", out var state) &&
                state.ValueKind == JsonValueKind.String && state.GetString()?.ToLowerInvariant() is
                    "failed" or "error" or "cancelled" or "canceled")
                throw new InvalidOperationException("Artifact extraction failed");
            extracted.Add(name, Id(response, "uploaded_blob_id", "uploadedBlobId"));
        }
        return new JobOutput(job.JobId, job.Files, extracted);
    }
}
```

The helper uses the runtime response type when serializing because some status DTOs are polymorphic. It accepts the same success/failure spellings as the supplied pipeline implementation. The manifest may contain nested paths (e.g. `model/model.joblib`); extraction always passes the full listed path. A duplicate basename is intentionally rejected rather than guessed.

This short teaching implementation does not retry eventual-consistency failures during log/result reads. If a completed job's result is not available yet, use the existing job ID to retry the read after a bounded delay; do not submit again. The pipeline SDK has its own bounded retry policy. Cancellation of the local wait does not necessarily cancel remote compute. Keep job IDs to monitor or cancel separately. Raw results and send responses can contain sensitive data; keep them on the server.

## Inspect or extract an existing completed job

Do not send another training request just to recover an artifact. Create `Workbench.Artifacts.cs`, which routes reads and extraction to the same module that produced the original job. A caller can submit `read-job` with just the module and job ID to list files, or supply an exact listed path or unique basename to extract it. This operation assumes the original job has already succeeded.

```csharp
using System.Text.Json;
namespace Tutorial;

public sealed partial class Workbench
{
    public async Task<JobOutput> ReadExistingJobAsync(string module, Guid id, string? artifact, CancellationToken ct)
    {
        // Use the correct module for the original job; all keys in this tutorial are the same.
        (Func<Guid, CancellationToken, Task<object>> read,
         Func<Guid, string, CancellationToken, Task<object>> extract) = module switch
        {
            "Dataset" => (
                async (job, token) => await client.DatasetClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.DatasetClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "ModelSelection" => (
                async (job, token) => await client.ModelSelectionClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.ModelSelectionClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Impute" => (
                async (job, token) => await client.ImputeClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.ImputeClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Preprocessing" => (
                async (job, token) => await client.PreprocessingClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.PreprocessingClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "FeatureExtraction" => (
                async (job, token) => await client.FeatureExtractionClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.FeatureExtractionClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Decomposition" => (
                async (job, token) => await client.DecompositionClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.DecompositionClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "RandomProjection" => (
                async (job, token) => await client.RandomProjectionClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.RandomProjectionClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "FeatureSelection" => (
                async (job, token) => await client.FeatureSelectionClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.FeatureSelectionClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Tree" => (
                async (job, token) => await client.TreeClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.TreeClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Svm" => (
                async (job, token) => await client.SvmClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.SvmClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "NaiveBayes" => (
                async (job, token) => await client.NaiveBayesClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.NaiveBayesClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Neighbors" => (
                async (job, token) => await client.NeighborsClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.NeighborsClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "GaussianProcess" => (
                async (job, token) => await client.GaussianProcessClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.GaussianProcessClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "NeuralNetwork" => (
                async (job, token) => await client.NeuralNetworkClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.NeuralNetworkClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Ensemble" => (
                async (job, token) => await client.EnsembleClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.EnsembleClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "KernelRidge" => (
                async (job, token) => await client.KernelRidgeClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.KernelRidgeClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Isotonic" => (
                async (job, token) => await client.IsotonicClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.IsotonicClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "LinearModel" => (
                async (job, token) => await client.LinearModelClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.LinearModelClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            "Cluster" => (
                async (job, token) => await client.ClusterClient.ResultAsync(model, job, size, key, timeout: HttpTimeout, cancellationToken: token),
                async (job, path, token) => await client.ClusterClient.ExtractAsync(model, job, path, size, key, key, timeout: HttpTimeout, cancellationToken: token)),
            _ => throw new ArgumentException("Unknown job module")
        };
        var manifest = Json(await read(id, ct));
        return await ExtractAsync((id, manifest, ArtifactPaths(manifest)), extract, ct,
            artifact is null ? Array.Empty<string>() : new[] { artifact });
    }
}
```

Example `read-job.json` (replace the ID and path with actual values):

```json
{
  "operation": "read-job",
  "module": "FeatureExtraction",
  "jobId": "COMPLETED-JOB-GUID",
  "artifact": "ACTUAL-PATH-FROM-MANIFEST"
}
```

Run via the console command or POST to `/api/steps`. Omit `artifact` for manifest-only inspection. A result read is not a new job; extraction may create another blob and should be performed only when needed. Module values are case-sensitive and must match the client that submitted the job.
