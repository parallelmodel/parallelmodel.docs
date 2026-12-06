# TorchGeometricDatasetAlgorithmParams class

Contains optional parameters for PyTorch Geometric dataset loading and generation.

```csharp
public sealed class TorchGeometricDatasetAlgorithmParams
```

## Public Members

| name | description |
| --- | --- |
| [TorchGeometricDatasetAlgorithmParams](TorchGeometricDatasetAlgorithmParams/TorchGeometricDatasetAlgorithmParams.md)() | The default constructor. |
| [Augmented](TorchGeometricDatasetAlgorithmParams/Augmented.md) { get; set; } | Gets or sets the whether the augmented dataset variant is requested. |
| [AverageDegree](TorchGeometricDatasetAlgorithmParams/AverageDegree.md) { get; set; } | Gets or sets the requested average node degree. |
| [AvgDegree](TorchGeometricDatasetAlgorithmParams/AvgDegree.md) { get; set; } | Gets or sets the requested average node degree. |
| [AvgNumChannels](TorchGeometricDatasetAlgorithmParams/AvgNumChannels.md) { get; set; } | Gets or sets the average number of channels. |
| [AvgNumNodes](TorchGeometricDatasetAlgorithmParams/AvgNumNodes.md) { get; set; } | Gets or sets the average number of nodes. |
| [BlockSizes](TorchGeometricDatasetAlgorithmParams/BlockSizes.md) { get; set; } | Gets or sets the sizes of the graph blocks or communities. |
| [CaseName](TorchGeometricDatasetAlgorithmParams/CaseName.md) { get; set; } | Gets or sets the name of the dataset case to select. |
| [Categories](TorchGeometricDatasetAlgorithmParams/Categories.md) { get; set; } | Gets or sets the dataset category selection. |
| [Category](TorchGeometricDatasetAlgorithmParams/Category.md) { get; set; } | Gets or sets the dataset category to select. |
| [Dataset](TorchGeometricDatasetAlgorithmParams/Dataset.md) { get; set; } | Gets or sets the dataset identifier or selection. |
| [Depth](TorchGeometricDatasetAlgorithmParams/Depth.md) { get; set; } | Gets or sets the depth parameter of the generated structure. |
| [EdgeProb](TorchGeometricDatasetAlgorithmParams/EdgeProb.md) { get; set; } | Gets or sets the probability of an edge in graph generation. |
| [EdgeProbs](TorchGeometricDatasetAlgorithmParams/EdgeProbs.md) { get; set; } | Gets or sets the edge probabilities supplied to the graph generator. |
| [Feature](TorchGeometricDatasetAlgorithmParams/Feature.md) { get; set; } | Gets or sets the feature selection option for the dataset. |
| [GraphGenerator](TorchGeometricDatasetAlgorithmParams/GraphGenerator.md) { get; set; } | Gets or sets the identifier of the graph generation method. |
| [GraphGeneratorKwargs](TorchGeometricDatasetAlgorithmParams/GraphGeneratorKwargs.md) { get; set; } | Gets or sets the additional arguments supplied to the graph generator. |
| [Group](TorchGeometricDatasetAlgorithmParams/Group.md) { get; set; } | Gets or sets the group selection for the dataset. |
| [Height](TorchGeometricDatasetAlgorithmParams/Height.md) { get; set; } | Gets or sets the height parameter supplied to the dataset generator. |
| [Hetero](TorchGeometricDatasetAlgorithmParams/Hetero.md) { get; set; } | Gets or sets the whether a heterogeneous graph representation is requested. |
| [Homophily](TorchGeometricDatasetAlgorithmParams/Homophily.md) { get; set; } | Gets or sets the requested graph homophily parameter. |
| [MaxPathLength](TorchGeometricDatasetAlgorithmParams/MaxPathLength.md) { get; set; } | Gets or sets the maximum path length for the graph dataset. |
| [MotifGenerator](TorchGeometricDatasetAlgorithmParams/MotifGenerator.md) { get; set; } | Gets or sets the identifier of the graph motif generator. |
| [Name](TorchGeometricDatasetAlgorithmParams/Name.md) { get; set; } | Gets or sets the name associated with this configuration or output. |
| [NodeHomophilyRatio](TorchGeometricDatasetAlgorithmParams/NodeHomophilyRatio.md) { get; set; } | Gets or sets the requested node homophily ratio. |
| [NumChannels](TorchGeometricDatasetAlgorithmParams/NumChannels.md) { get; set; } | Gets or sets the number of channels. |
| [NumClasses](TorchGeometricDatasetAlgorithmParams/NumClasses.md) { get; set; } | Gets or sets the number of classes. |
| [NumEdges](TorchGeometricDatasetAlgorithmParams/NumEdges.md) { get; set; } | Gets or sets the number of edges. |
| [NumEdgeTypes](TorchGeometricDatasetAlgorithmParams/NumEdgeTypes.md) { get; set; } | Gets or sets the number of edge types. |
| [NumGraphs](TorchGeometricDatasetAlgorithmParams/NumGraphs.md) { get; set; } | Gets or sets the number of graphs. |
| [NumGroups](TorchGeometricDatasetAlgorithmParams/NumGroups.md) { get; set; } | Gets or sets the number of groups. |
| [NumInfectedNodes](TorchGeometricDatasetAlgorithmParams/NumInfectedNodes.md) { get; set; } | Gets or sets the number of infected nodes in the generated dataset. |
| [NumMotifs](TorchGeometricDatasetAlgorithmParams/NumMotifs.md) { get; set; } | Gets or sets the number of graph motifs. |
| [NumNodes](TorchGeometricDatasetAlgorithmParams/NumNodes.md) { get; set; } | Gets or sets the number of nodes. |
| [NumNodesPerClass](TorchGeometricDatasetAlgorithmParams/NumNodesPerClass.md) { get; set; } | Gets or sets the number of nodes per class. |
| [NumNodeTypes](TorchGeometricDatasetAlgorithmParams/NumNodeTypes.md) { get; set; } | Gets or sets the number of node types. |
| [Pair](TorchGeometricDatasetAlgorithmParams/Pair.md) { get; set; } | Gets or sets the dataset pair selection. |
| [Partiality](TorchGeometricDatasetAlgorithmParams/Partiality.md) { get; set; } | Gets or sets the partiality option for the dataset. |
| [Preprocess](TorchGeometricDatasetAlgorithmParams/Preprocess.md) { get; set; } | Gets or sets the preprocessing option supplied to the dataset loader. |
| [Root](TorchGeometricDatasetAlgorithmParams/Root.md) { get; set; } | Gets or sets the root path supplied to the dataset loader. |
| [Setting](TorchGeometricDatasetAlgorithmParams/Setting.md) { get; set; } | Gets or sets the dataset setting to select. |
| [Size](TorchGeometricDatasetAlgorithmParams/Size.md) { get; set; } | Gets or sets the dataset size selection. |
| [Split](TorchGeometricDatasetAlgorithmParams/Split.md) { get; set; } | Gets or sets the dataset split selection. |
| [Subset](TorchGeometricDatasetAlgorithmParams/Subset.md) { get; set; } | Gets or sets the dataset subset selection. |
| [Task](TorchGeometricDatasetAlgorithmParams/Task.md) { get; set; } | Gets or sets the task selection for the dataset. |
| [TestArea](TorchGeometricDatasetAlgorithmParams/TestArea.md) { get; set; } | Gets or sets the area selected for testing. |
| [TokenizerName](TorchGeometricDatasetAlgorithmParams/TokenizerName.md) { get; set; } | Gets or sets the name of the tokenizer selected for the dataset. |
| [Train](TorchGeometricDatasetAlgorithmParams/Train.md) { get; set; } | Gets or sets the whether the training partition is requested. |
| [UseNodeAttr](TorchGeometricDatasetAlgorithmParams/UseNodeAttr.md) { get; set; } | Gets or sets the whether node attributes are included. |
| [UsePcst](TorchGeometricDatasetAlgorithmParams/UsePcst.md) { get; set; } | Gets or sets the whether the PCST option is enabled for graph processing. |
| [Width](TorchGeometricDatasetAlgorithmParams/Width.md) { get; set; } | Gets or sets the width parameter supplied to the dataset generator. |

## See Also

* namespace [ParallelModel.Sdk.ML.Dataset.Models](../ParallelModel.Sdk.md)

<!-- DO NOT EDIT: generated by xmldocmd for ParallelModel.Sdk.dll -->
