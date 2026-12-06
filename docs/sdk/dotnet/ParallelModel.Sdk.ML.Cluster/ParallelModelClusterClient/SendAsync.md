# ParallelModelClusterClient.SendAsync method (1 of 11)

Submits an AgglomerativeClustering job for the specified model.

```csharp
public Task<AgglomerativeClusteringJobSendResponseModel> SendAsync(Guid modelId, 
    AgglomerativeClusteringJobSendRequestModel request, string computeSize, 
    string trainEncryptionKey, string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [AgglomerativeClusteringJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/AgglomerativeClusteringJobSendResponseModel.md)
* class [AgglomerativeClusteringJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/AgglomerativeClusteringJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (2 of 11)

Submits a DBSCAN job for the specified model.

```csharp
public Task<DBSCANJobSendResponseModel> SendAsync(Guid modelId, DBSCANJobSendRequestModel request, 
    string computeSize, string trainEncryptionKey, string outputEncryptionKey, 
    TimeSpan? timeout = default, CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [DBSCANJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/DBSCANJobSendResponseModel.md)
* class [DBSCANJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/DBSCANJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (3 of 11)

Submits a HDBSCAN job for the specified model.

```csharp
public Task<HDBSCANJobSendResponseModel> SendAsync(Guid modelId, 
    HDBSCANJobSendRequestModel request, string computeSize, string trainEncryptionKey, 
    string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [HDBSCANJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/HDBSCANJobSendResponseModel.md)
* class [HDBSCANJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/HDBSCANJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (4 of 11)

Submits an OPTICS job for the specified model.

```csharp
public Task<OPTICSJobSendResponseModel> SendAsync(Guid modelId, OPTICSJobSendRequestModel request, 
    string computeSize, string trainEncryptionKey, string outputEncryptionKey, 
    TimeSpan? timeout = default, CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [OPTICSJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/OPTICSJobSendResponseModel.md)
* class [OPTICSJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/OPTICSJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (5 of 11)

Submits a SpectralClustering job for the specified model.

```csharp
public Task<SpectralClusteringJobSendResponseModel> SendAsync(Guid modelId, 
    SpectralClusteringJobSendRequestModel request, string computeSize, string trainEncryptionKey, 
    string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [SpectralClusteringJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/SpectralClusteringJobSendResponseModel.md)
* class [SpectralClusteringJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/SpectralClusteringJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (6 of 11)

Submits an AffinityPropagation job for the specified model.

```csharp
public Task<AffinityPropagationJobSendResponseModel> SendAsync(Guid modelId, 
    AffinityPropagationJobSendRequestModel request, string computeSize, string trainEncryptionKey, 
    string testEncryptionKey, string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| testEncryptionKey | The Base64 encryption key for the test data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [AffinityPropagationJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/AffinityPropagationJobSendResponseModel.md)
* class [AffinityPropagationJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/AffinityPropagationJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (7 of 11)

Submits a Birch job for the specified model.

```csharp
public Task<BirchJobSendResponseModel> SendAsync(Guid modelId, BirchJobSendRequestModel request, 
    string computeSize, string trainEncryptionKey, string testEncryptionKey, 
    string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| testEncryptionKey | The Base64 encryption key for the test data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [BirchJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/BirchJobSendResponseModel.md)
* class [BirchJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/BirchJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (8 of 11)

Submits a BisectingKMeans job for the specified model.

```csharp
public Task<BisectingKMeansJobSendResponseModel> SendAsync(Guid modelId, 
    BisectingKMeansJobSendRequestModel request, string computeSize, string trainEncryptionKey, 
    string testEncryptionKey, string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| testEncryptionKey | The Base64 encryption key for the test data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [BisectingKMeansJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/BisectingKMeansJobSendResponseModel.md)
* class [BisectingKMeansJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/BisectingKMeansJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (9 of 11)

Submits a KMeans job for the specified model.

```csharp
public Task<KMeansJobSendResponseModel> SendAsync(Guid modelId, KMeansJobSendRequestModel request, 
    string computeSize, string trainEncryptionKey, string testEncryptionKey, 
    string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| testEncryptionKey | The Base64 encryption key for the test data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [KMeansJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/KMeansJobSendResponseModel.md)
* class [KMeansJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/KMeansJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (10 of 11)

Submits a MeanShift job for the specified model.

```csharp
public Task<MeanShiftJobSendResponseModel> SendAsync(Guid modelId, 
    MeanShiftJobSendRequestModel request, string computeSize, string trainEncryptionKey, 
    string testEncryptionKey, string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| testEncryptionKey | The Base64 encryption key for the test data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [MeanShiftJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/MeanShiftJobSendResponseModel.md)
* class [MeanShiftJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/MeanShiftJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

---

# ParallelModelClusterClient.SendAsync method (11 of 11)

Submits a MiniBatchKMeans job for the specified model.

```csharp
public Task<MiniBatchKMeansJobSendResponseModel> SendAsync(Guid modelId, 
    MiniBatchKMeansJobSendRequestModel request, string computeSize, string trainEncryptionKey, 
    string testEncryptionKey, string outputEncryptionKey, TimeSpan? timeout = default, 
    CancellationToken cancellationToken = default)
```

| parameter | description |
| --- | --- |
| modelId | The model identifier. |
| request | The job submission request containing the input and output configuration. |
| computeSize | The compute size identifier sent with the request. |
| trainEncryptionKey | The Base64 encryption key for the training data. |
| testEncryptionKey | The Base64 encryption key for the test data. |
| outputEncryptionKey | The Base64 encryption key for the output data or artifact. |
| timeout | An optional timeout for the API request. |
| cancellationToken | A token used to cancel the asynchronous operation. |

## Return Value

A task that returns the job submission response.

## Exceptions

| exception | condition |
| --- | --- |
| [ParallelModelConfigurationException](../../ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | A required identifier, compute size or supplied encryption key is invalid. |
| ArgumentNullException | The request is null. |

## See Also

* class [MiniBatchKMeansJobSendResponseModel](../../ParallelModel.Sdk.ML.Cluster.Models.Responses/MiniBatchKMeansJobSendResponseModel.md)
* class [MiniBatchKMeansJobSendRequestModel](../../ParallelModel.Sdk.ML.Cluster.Models.Requests/MiniBatchKMeansJobSendRequestModel.md)
* class [ParallelModelClusterClient](../ParallelModelClusterClient.md)
* namespace [ParallelModel.Sdk.ML.Cluster](../../ParallelModel.Sdk.md)

<!-- DO NOT EDIT: generated by xmldocmd for ParallelModel.Sdk.dll -->
