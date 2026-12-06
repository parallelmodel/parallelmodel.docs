---
title: "04 · Build the React TypeScript pipeline interface"
sidebar_position: 4
---

## Scenario A: one click to run the pipeline

The second page uses the same SDK-backed server routes as external callers. It lets the user select generation or upload and choose between raw inference and diagnostic training. It intentionally displays the returned JSON and does not send credentials to the browser. Create the page below without replacing the standalone page.

Create `app/pipeline/page.tsx`:

```tsx
"use client";
import { useState, type FormEvent } from "react";
export default function PipelinePage() {
  const [source, setSource] = useState("generate");
  const [mode, setMode] = useState("baseline");
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = new FormData(event.currentTarget);
    setBusy(true); setOutput("Running pipeline…");
    try {
      const response = await fetch("/api/pipeline", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Pipeline failed");
      setOutput(JSON.stringify(result, null, 2));
    } catch (error) { setOutput(error instanceof Error ? error.message : "Request failed"); }
    finally { setBusy(false); }
  }
  return <main style={{ maxWidth: 900, margin: "2rem auto", padding: "1rem" }}>
    <h1>ParallelModel pipeline workbench</h1>
    <form onSubmit={submit}><fieldset disabled={busy}>
      <p><label>Mode <select name="mode" value={mode} onChange={e => setMode(e.target.value)}>
        <option value="baseline">Train and predict (raw features)</option>
        <option value="diagnostic">Diagnostic: impute, scale, train</option>
      </select></label></p>
      <p><label>Source <select name="source" value={source} onChange={e => setSource(e.target.value)}>
        <option value="generate">Generate a dataset</option>
        <option value="upload">Upload a CSV</option>
      </select></label></p>
      {source === "upload" && <p><label>CSV <input name="csv" type="file" accept=".csv,text/csv" required /></label></p>}
      {mode === "baseline" && <><p><label>First feature <input name="first" type="number" step="any" defaultValue="2" required /></label></p>
        <p><label>Second feature <input name="second" type="number" step="any" defaultValue="3" required /></label></p></>}
      {mode === "diagnostic" && <p>For inspecting transformations only. Not a production evaluation or raw prediction model.</p>}
      <button>Run pipeline</button>
    </fieldset></form>
    <p><a href="/">Open standalone workbench</a></p>
    <pre aria-live="polite" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{output}</pre>
  </main>;
}
```

Visit `http://localhost:3000/pipeline`. Run baseline + generate, baseline + upload, diagnostic + generate and diagnostic + upload. Compare the final dataset and model IDs, feature order and prediction when available. The remote jobs will have different IDs on every new run. The result view shows the final response, not live streamed progress; callbacks appear in the server terminal.

For a repeated prediction, take the baseline model blob ID and features back to the standalone page. Choose `predict`, paste the model ID and enter a new row; no training will run. Do not reuse the diagnostic model with raw numeric inputs.
