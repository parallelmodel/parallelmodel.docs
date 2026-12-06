---
title: "05 \u00b7 Validation, troubleshooting and deployment"
sidebar_position: 5
---

## Validate a complete training run

Check that the dataset is CSV and has a single target, the model selection outputs distinct train/test blobs, all feature columns match in order, the training job reaches success, and exactly one direct `model.joblib` artifact is extracted. Check `run.Status` and `run.Model`, not just the HTTP response code. Validate held-out metrics against task-appropriate baselines; the tutorial sets `ConfirmTrainingEvaluationContract = false` and makes no metric claim.

| Symptom | Check |
| --- | --- |
| Authentication/authorization error | Client ID, secret, region, scopes and model ownership |
| Missing output blob | Correct encryption key and actual full artifact path |
| Invalid target | Actual CSV header and target column distinct from features |
| Job never completes | Compute size, server logs, job ID and bounded timeout |
| Result not yet visible | Retry the result read on the existing job; do not duplicate submission |
| Prediction schema mismatch | Trained feature names/order, input width and data type |
| Raw input rejected | Transformation replay is not supported; use raw baseline |
| 422 from API | Inspect partial pipeline summary and trusted remote logs |
| 502 from API | Check server-side diagnostics and SDK errors |

## Production safeguards

Persist model metadata and key references, never secrets in browser state or logs. Authorize every model and blob reference. Add input schema validation, quotas, rate limits and bounded file sizes. Use a persistent queue and worker rather than holding long HTTP requests open. Separate development credentials from production and rotate keys. Track remote jobs independently of the client connection and implement explicit cancellation where supported. Validate estimator capabilities before requesting probabilities or transforms.

## Local verification

Run `dotnet build` after copying every shared code file, then exercise each module with actual credentials and datasets. Test generated and uploaded sources independently. Compare actual manifest paths to the tutorial before extracting; verify all model schemas before prediction. The tutorials were source-inspected against the uploaded SDK v1.0.0. No .NET compiler, live platform run, or frontend build was available during generation. The worker-specific artifact names and runtime outputs still need testing. The documentation uses a local single-model architecture; no SDK source was modified.

- [NuGet package](https://www.nuget.org/packages/ParallelModel.Sdk/)
- [SDK repository](https://github.com/parallelmodel/ParallelModel.DotNet)
