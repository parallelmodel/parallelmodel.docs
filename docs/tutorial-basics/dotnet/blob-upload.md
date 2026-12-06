---
title: "03 \u00b7 Upload and download a CSV"
sidebar_position: 3
---

Create `points.csv` with two numeric features and a binary target. This sample is deliberately small and synthetic; it demonstrates the contract rather than model quality.

```csv
x1,x2,target
0,0,0
1,3,0
2,6,0
3,9,0
4,12,0
5,2,1
6,5,1
7,8,1
8,11,1
9,1,1
0,4,0
1,7,0
2,10,0
3,0,0
4,3,0
5,6,1
6,9,1
7,12,1
8,2,1
9,5,1
0,8,0
1,11,0
2,1,0
3,4,0
4,7,0
5,10,1
6,0,1
7,3,1
8,6,1
9,9,1
0,12,0
1,2,0
2,5,0
3,8,0
4,11,0
5,1,1
6,4,1
7,7,1
8,10,1
9,0,1
```

For text operations create `documents.csv` (text and a label). Do not use the numeric sample with CountVectorizer or text PCA.

```csv
text,target
bright sunny day sample 0,0
dark rainy night sample 1,1
warm sunny weather sample 2,0
cold rainy weather sample 3,1
clear bright sky sample 4,0
storm dark sky sample 5,1
sunny summer afternoon sample 6,0
rainy winter afternoon sample 7,1
sunlight warm breeze sample 8,0
thunder cold rain sample 9,1
clear warm morning sample 10,0
cloudy cold evening sample 11,1
bright summer sky sample 12,0
dark winter sky sample 13,1
warm sun rises sample 14,0
cold rain falls sample 15,1
sunny beach weather sample 16,0
rainy mountain weather sample 17,1
bright clear afternoon sample 18,0
dark storm evening sample 19,1
```

Create `Workbench.Blob.cs`:

```csharp
using System.Text.Json;
namespace Tutorial;
public sealed partial class Workbench
{
    public async Task<object> UploadAsync(string file, CancellationToken ct)
    {
        if (!File.Exists(file) || !Path.GetExtension(file).Equals(".csv", StringComparison.OrdinalIgnoreCase))
            throw new ArgumentException("Select an existing CSV");
        var response = await client.BlobClient.UploadAsync(model, file, key,
            $"dataset-{Guid.NewGuid():N}.csv", tags: ["tutorial"],
            timeout: HttpTimeout, cancellationToken: ct);
        if (!response.Ok || response.Data is not { } data)
            throw new InvalidOperationException("Upload failed");
        var blob = Id(data, "id", "blob_id", "blobId", "uploaded_blob_id", "uploadedBlobId");
        return new { blob, file = Path.GetFileName(file) };
    }

    public Task<byte[]> DownloadAsync(Guid blob, CancellationToken ct) =>
        client.BlobClient.DownloadBytesAsync(model, blob, key, HttpTimeout, ct);
}
```

The SDK upload accepts a local file path, not a browser `File` object. ASP.NET Core will stage a multipart file into a temporary file in lesson 15. Save the returned blob ID; the ID and key are required to read it. Inspect the CSV and use the exact column names and order. Do not treat an archive blob as a CSV. For uploaded points use `x1`, `x2`, `target`. For text use `text`, `target`.

Console: `dotnet run --project Tutorial.Console -- upload points.csv` (from the solution root). API: `POST /api/datasets/upload` with multipart field `file`. A caller never supplies a server file path.
