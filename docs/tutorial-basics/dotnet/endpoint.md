---
title: "15 \u00b7 ASP.NET Core standalone HTTP endpoints"
sidebar_position: 15
---

The API uses the same class library as the console. It accepts a constrained command DTO instead of raw SDK credentials, and accepts files via multipart upload. The SDK is registered as a single server-side service and disposed by the host. These endpoints deliberately bind only to loopback and assume a single trusted operator. They are synchronous teaching endpoints: an HTTP request waits while remote compute runs. Do not deploy publicly or allow arbitrary blob IDs in production.

Replace `Tutorial.Api/Program.cs` (includes the pipeline routes used in Step 2):

```csharp
using System.Text.Json;
using Microsoft.AspNetCore.Http.Features;
using Tutorial;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<Workbench>();
builder.Services.Configure<FormOptions>(o => o.MultipartBodyLengthLimit = 10 * 1024 * 1024);
var app = builder.Build();

// Local single-user teaching host only. Do not deploy without caller authentication/authorization.
app.MapPost("/api/steps", async (Command command, Workbench workbench, CancellationToken ct) =>
    await Run(() => workbench.ExecuteAsync(command, ct)));
app.MapPost("/api/datasets/upload", async (IFormFile file, Workbench workbench, CancellationToken ct) =>
    await Run(() => Stage(file, (path, token) => workbench.UploadAsync(path, token), ct)))
    .DisableAntiforgery(); // Local non-cookie API example; production must apply its own auth/CSRF policy.
app.MapPost("/api/pipelines/generated", async (Command command, Workbench workbench, CancellationToken ct) =>
    await Run(() => workbench.GeneratedPipelineAsync(command.Algorithm, command.Values, ct)));
app.MapPost("/api/pipelines/uploaded", async (IFormFile file, [Microsoft.AspNetCore.Mvc.FromForm] string target, [Microsoft.AspNetCore.Mvc.FromForm] string algorithm,
    Workbench workbench, CancellationToken ct) =>
    await Run(() => Stage(file, (path, token) => workbench.UploadedPipelineAsync(path, target, algorithm, null, token), ct)))
    .DisableAntiforgery();

// Explicit authentication on startup, without printing the access token.
await app.Services.GetRequiredService<Workbench>().AuthenticateAsync(app.Lifetime.ApplicationStopping);
await app.RunAsync("http://localhost:5070");

static async Task<IResult> Run(Func<Task<object>> operation)
{
    try
    {
        var result = await operation();
        var json = JsonSerializer.SerializeToElement(result, new JsonSerializerOptions(JsonSerializerDefaults.Web));
        if (json.ValueKind == JsonValueKind.Object && json.TryGetProperty("runId", out _) &&
            json.TryGetProperty("status", out var status) && status.GetString() != "Succeeded")
            return Results.Json(result, statusCode: 422);
        return Results.Ok(result);
    }
    catch (ArgumentException) { return Results.BadRequest(new { error = "Invalid request" }); }
    catch (OperationCanceledException) { return Results.Problem("Local wait cancelled or timed out", statusCode: 504); }
    catch (Exception) { return Results.Problem("Operation failed; inspect trusted job diagnostics", statusCode: 502); }
}

static async Task<object> Stage(IFormFile file, Func<string, CancellationToken, Task<object>> run, CancellationToken ct)
{
    if (file.Length <= 0 || file.Length > 10 * 1024 * 1024 ||
        !Path.GetExtension(file.FileName).Equals(".csv", StringComparison.OrdinalIgnoreCase))
        throw new ArgumentException("Expected a nonempty CSV up to 10 MiB");
    var dir = Path.Combine(Path.GetTempPath(), "pm-tutorial-" + Guid.NewGuid().ToString("N"));
    Directory.CreateDirectory(dir);
    var path = Path.Combine(dir, "dataset.csv");
    try
    {
        await using (var stream = File.Create(path)) await file.CopyToAsync(stream, ct);
        return await run(path, ct);
    }
    finally { Directory.Delete(dir, recursive: true); }
}
```

The multipart form fields for the uploaded pipeline bind explicitly from form data. A server-generated path prevents user-supplied path traversal. The temporary file is removed after completion, not before the SDK reads it. File extension and length are not a full CSV security/format validation; add schema checks and quotas in production. ASP.NET Core request body limits may also apply. The endpoint has no cookie authentication, so the local sample disables antiforgery only for multipart routes. Add proper identity/authorization, tenant-scoped blob ownership, quotas and CSRF protection as appropriate before any deployment.

## Run and call the API

```powershell
dotnet run --project Tutorial.Api --no-launch-profile
# In a second terminal (PowerShell):
curl.exe -X POST http://localhost:5070/api/datasets/upload -F "file=@points.csv"
curl.exe -X POST http://localhost:5070/api/steps -H "Content-Type: application/json" --data-binary "@generate.json"
curl.exe -X POST http://localhost:5070/api/steps -H "Content-Type: application/json" --data-binary "@split.json"
curl.exe -X POST http://localhost:5070/api/steps -H "Content-Type: application/json" --data-binary "@train.json"
curl.exe -X POST http://localhost:5070/api/steps -H "Content-Type: application/json" --data-binary "@predict.json"
```

| Route | Input | Result |
| --- | --- | --- |
| POST /api/datasets/upload | multipart file | dataset blob ID |
| POST /api/steps | command JSON | result, extracted IDs or prediction |
| POST /api/pipelines/generated | command JSON | pipeline summary |
| POST /api/pipelines/uploaded | multipart file, target, algorithm | pipeline summary |

For all standalone module calls see the JSON command in its individual lesson. Error responses are deliberately generic; job IDs are logged server-side. Status 422 is used for failed pipeline runs; bad input returns 400; timeout/cancellation may return 504 if the connection remains open. In production, prefer persistent job tracking and a 202 Accepted response with separate status and cancellation endpoints rather than long-running HTTP requests.

For a React frontend, use the TypeScript workbench as inspiration but adapt it to these actual routes and command fields (next lesson). This is an alternative backend, not a requirement to run both SDKs.
