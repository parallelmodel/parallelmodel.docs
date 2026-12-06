---
title: "15 · Build the React TypeScript standalone interface"
sidebar_position: 15
---

## Scenario A: a web interface for every independent operation

The page stores dataset, partition and model IDs separately, then sends one operation at a time to the same API that curl uses. The user can inspect artifacts before choosing the next stage. A successful extraction does not automatically replace an input because transformations may change the schema. Copy the returned blob into the desired field and update the features if appropriate.

Create `app/page.tsx`:

```tsx
"use client";
import { useState, type FormEvent } from "react";

const operations = ["generate", "split", "impute", "preprocessing", "feature-extraction",
  "decomposition", "random-projection", "feature-selection", "train", "cluster", "extract", "predict"];
const trainers = ["tree", "svm", "naiveBayes", "neighbors", "gaussianProcess", "neuralNetwork", "ensemble", "kernelRidge", "isotonic", "linearModel"];

export default function Page() {
  const [op, setOp] = useState("generate");
  const [blob, setBlob] = useState("");
  const [train, setTrain] = useState("");
  const [test, setTest] = useState("");
  const [modelBlobId, setModelBlobId] = useState("");
  const [columns, setColumns] = useState("x1,x2");
  const [target, setTarget] = useState("target");
  const [output, setOutput] = useState("");
  const [busy, setBusy] = useState(false);
  const [lastJob, setLastJob] = useState("");
  const [module, setModule] = useState("impute");
  const [files, setFiles] = useState<string[]>([]);

  async function run(url: string, body: FormData | Record<string, unknown>, operation: string) {
    setBusy(true); setOutput("Running operation…");
    try {
      const response = await fetch(url, { method: "POST", ...(body instanceof FormData
        ? { body } : { body: JSON.stringify(body), headers: { "Content-Type": "application/json" } }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Request failed");
      // Keep original dataset and partition IDs visible. Extraction returns a candidate blob;
      // choose whether it should replace your input and update the schema yourself.
      if ((operation === "upload" || operation === "generate") && data.blob) setBlob(data.blob);
      if ((operation === "upload" || operation === "generate" || operation === "split" || operation === "train") && Array.isArray(data.features)) setColumns(data.features.join(","));
      if (typeof data.target === "string") setTarget(data.target);
      if (operation === "split") { setTrain(data.train); setTest(data.test); }
      if (operation === "train") setModelBlobId(data.modelBlobId);
      if (data.jobId) {
        setLastJob(data.jobId); setFiles(Array.isArray(data.files) ? data.files : []);
        setModule(operation === "train" && !(body instanceof FormData) ? String(body.algorithm) : operation);
      }
      setOutput(JSON.stringify(data, null, 2));
    } catch (error) { setOutput(error instanceof Error ? error.message : "Request failed"); }
    finally { setBusy(false); }
  }
  function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); void run("/api/upload", new FormData(event.currentTarget), "upload");
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    const features = columns.split(",").map(s => s.trim()).filter(Boolean);
    const row = String(form.get("row") ?? "").split(",").map(s => s.trim());
    if (op === "predict" && row.some(s => !s || !Number.isFinite(Number(s)))) { setOutput("Enter finite comma-separated numbers"); return; }
    void run("/api/steps", { operation: op, blob, train, test, modelBlobId, features, target,
      stratify: form.get("stratify") === "on",
      algorithm: form.get("algorithm"), textColumn: form.get("textColumn"),
      row: row.map(Number), module, jobId: lastJob, filename: form.get("filename") }, op);
  }

  return <main style={{ maxWidth: 900, margin: "2rem auto", padding: "1rem" }}>
    <h1>ParallelModel standalone workbench</h1>
    <p>Upload or generate, then run individual SDK operations. Each job exposes its own result.</p>
    <form onSubmit={upload}><fieldset disabled={busy}>
      <legend>Upload a dataset</legend>
      <label>CSV <input name="csv" type="file" accept=".csv,text/csv" required /></label>
      <label>Target <input name="target" value={target} onChange={e => setTarget(e.target.value)} required /></label>
      <button>Upload CSV</button>
    </fieldset></form>
    <form onSubmit={submit}><fieldset disabled={busy}>
      <legend>Run one operation</legend>
      <p><label>Operation <select value={op} onChange={e => setOp(e.target.value)}>{operations.map(v => <option key={v}>{v}</option>)}</select></label></p>
      <p><label>Input dataset blob <input value={blob} onChange={e => setBlob(e.target.value)} /></label></p>
      <p><label>Train blob <input value={train} onChange={e => setTrain(e.target.value)} /></label></p>
      <p><label>Test blob <input value={test} onChange={e => setTest(e.target.value)} /></label></p>
      <p><label>Feature order <input value={columns} onChange={e => setColumns(e.target.value)} /></label></p>
      <p><label>Target <input value={target} onChange={e => setTarget(e.target.value)} /></label></p>
      <p><label>Text column <input name="textColumn" defaultValue="text" /></label></p>
      <p><label><input type="checkbox" name="stratify" defaultChecked /> Stratified split (classification)</label></p>
      <p><label>Trainer <select name="algorithm">{trainers.map(v => <option key={v}>{v}</option>)}</select></label></p>
      <p><label>Model blob <input value={modelBlobId} onChange={e => setModelBlobId(e.target.value)} /></label></p>
      <p><label>Prediction values <input name="row" defaultValue="2,3" /></label></p>
      <p><label>Job module <input value={module} onChange={e => setModule(e.target.value)} /></label></p>
      <p><label>Job ID <input value={lastJob} onChange={e => setLastJob(e.target.value)} /></label></p>
      <p><label>Extract basename <input name="filename" list="manifest" /></label></p>
      <datalist id="manifest">{files.map(path => <option key={path} value={path.split(/[\\/]/).pop()} />)}</datalist>
      <button>Run {op}</button>
    </fieldset></form>
    <p><a href="/pipeline">Open pipeline workbench</a></p>
    <pre aria-live="polite" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{output}</pre>
  </main>;
}
```

Start `npm run dev -- --hostname 127.0.0.1` and visit `http://localhost:3000`. Try these separate paths:

| Exercise | Click sequence | What to inspect |
| --- | --- | --- |
| Generate numeric data | generate → split → train (tree) → predict | Generated schema, two partition IDs, model blob, prediction |
| Upload numeric data | Upload points.csv → split → train (tree) → predict | Same flow with x1,x2 |
| Missing values | Upload CSV with blanks → impute → extract | Imputation manifest and actual imputed artifact |
| Scaling | Select numeric input → preprocessing → extract | Transformed values and feature order |
| Text extraction | Upload documents.csv → feature-extraction → extract | Vocabulary-dependent output |
| Decomposition | Upload documents.csv → decomposition → extract | Reduced representation |
| Feature selection | Numeric blob → feature-selection → extract | Selected feature names |
| Projection | Numeric blob → random-projection → extract | New representation and target retention |
| Clustering | Upload documents.csv → split → cluster | Text clustering manifest |

Do not interpret these independent diagnostic transformations as a production fitted pipeline. Keep the original raw classification branch for your inference experiment. The interface intentionally exposes IDs and manifests for local learning; a real application should store these server-side, enforce access ownership and display a smaller result summary.
