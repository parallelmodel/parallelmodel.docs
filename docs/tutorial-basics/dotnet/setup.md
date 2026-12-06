---
title: "01 \u00b7 .NET setup and authentication"
sidebar_position: 1
---

# Create a .NET 10 machine learning workbench

Use the official [ParallelModel.Sdk NuGet package](https://www.nuget.org/packages/ParallelModel.Sdk/) and [C# SDK source](https://github.com/parallelmodel/ParallelModel.DotNet). These lessons use the uploaded version 1.0.0 source and its `net10.0` project. Both the console and ASP.NET Core API use a shared class library; the React client may call the API instead of the TypeScript backend. No browser receives OAuth credentials or blob encryption keys.

## Create the solution

Run from a new directory (PowerShell):

```powershell
dotnet new sln -n ParallelModelTutorial
dotnet new classlib -n Tutorial.Shared -f net10.0
dotnet new console -n Tutorial.Console -f net10.0
dotnet new web -n Tutorial.Api -f net10.0
dotnet sln add Tutorial.Shared Tutorial.Console Tutorial.Api
dotnet add Tutorial.Shared package ParallelModel.Sdk --version 1.0.0
dotnet add Tutorial.Console reference Tutorial.Shared
dotnet add Tutorial.Api reference Tutorial.Shared
```

Delete the default `Class1.cs`. Save each subsequent C# file inside `Tutorial.Shared` unless instructed otherwise. Use the console host from lesson 14 and API host from lesson 15 after adding the shared files from both stages.

## Configuration

Set these environment variables in the shell that launches either host. Replace placeholders with values issued for your model/application; the encryption key must be valid for the platform. All tutorial artifacts use a single key for simplicity, including extracted artifacts. Use a secret manager and key references in production.

```powershell
$env:PARALLELMODEL_REGION = "uk1"
$env:PARALLELMODEL_CLIENT_ID = "YOUR_CLIENT_ID"
$env:PARALLELMODEL_CLIENT_SECRET = "YOUR_CLIENT_SECRET"
$env:PARALLELMODEL_MODEL_ID = "YOUR_MODEL_GUID"
$env:PARALLELMODEL_COMPUTE_SIZE = "cpu.0p5c.1gi"
$env:PARALLELMODEL_ENCRYPTION_KEY = "YOUR_BASE64_ENCRYPTION_KEY"
```

Provision a model and credentials with the scopes needed for the selected operations before starting. The client defaults to the Auth and Core API base URIs and uses client-credentials authentication with token refresh. The model ID identifies the platform resource; it is not an extracted trained-model blob ID.

Create `Workbench.cs`:

```csharp
using ParallelModel.Sdk;
using ParallelModel.Sdk.Authentication;

namespace Tutorial;

public sealed partial class Workbench : IDisposable
{
    private static string Env(string name) =>
        Environment.GetEnvironmentVariable(name) is { Length: > 0 } value
            ? value : throw new InvalidOperationException($"Missing {name}");

    private readonly ParallelModelClient client = new(new DefaultParallelModelAuthenticationOptions
    {
        Region = Env("PARALLELMODEL_REGION"),
        ClientId = Env("PARALLELMODEL_CLIENT_ID"),
        ClientSecret = Env("PARALLELMODEL_CLIENT_SECRET")
    });
    private readonly Guid model = Guid.Parse(Env("PARALLELMODEL_MODEL_ID"));
    private readonly string size = Env("PARALLELMODEL_COMPUTE_SIZE");
    private readonly string key = Env("PARALLELMODEL_ENCRYPTION_KEY");
    private static readonly TimeSpan HttpTimeout = TimeSpan.FromMinutes(5);
    private static string Name(string operation) => $"{operation}-{Guid.NewGuid():N}.zip";
    public Task<string> AuthenticateAsync(CancellationToken ct) => client.AuthenticateAsync(ct);
    public void Dispose() => client.Dispose();
}
```

Do not print the return value of `AuthenticateAsync`: it is an access token. The SDK owns its internally created HTTP client; dispose the workbench when the host shuts down. The examples use a single trusted model and key; do not expose this sample as a public multi-tenant service.

## Next

[Job lifecycle](./job-lifecycle.md) adds common remote job orchestration. The complete example is documentation-only: copy the indicated files into your own solution. The tutorials were checked against the supplied source, not executed against a live account.
