---
title: "16 \u00b7 React interface backed by ASP.NET Core"
sidebar_position: 16
---

Use React as the browser UI and the .NET SDK on the server. This is a small command-driven interface that supports all individual standalone operations by editing the JSON from their lessons, and both baseline pipeline sources. The browser never imports the .NET SDK or handles the keys. It uses a same-origin Vite development proxy to reach the API.

```bash
npm create vite@latest tutorial-ui -- --template react-ts
cd tutorial-ui
npm install
```

Replace `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ plugins: [react()], server: { proxy: { "/api": "http://localhost:5070" } } });
```

Replace `src/App.tsx`:

```tsx
import { useState } from "react";

async function request(path: string, init: RequestInit) {
  const response = await fetch(path, init);
  const data = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(data));
  return data;
}

export default function DotNetWorkbench() {
  const [file, setFile] = useState<File | null>(null);
  const [command, setCommand] = useState(JSON.stringify({ operation: "generate" }, null, 2));
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  async function run(action: "upload" | "steps" | "pipeline-upload" | "pipeline-generate") {
    setBusy(true); setResult("");
    try {
      let data;
      if (action === "upload" || action === "pipeline-upload") {
        if (!file) throw new Error("Select a CSV");
        const form = new FormData(); form.append("file", file);
        if (action === "pipeline-upload") { form.append("target", "target"); form.append("algorithm", "tree"); }
        data = await request(action === "upload" ? "/api/datasets/upload" : "/api/pipelines/uploaded", { method: "POST", body: form });
      } else {
        data = await request(action === "steps" ? "/api/steps" : "/api/pipelines/generated", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(action === "steps" ? JSON.parse(command) : { algorithm: "tree" })
        });
      }
      setResult(JSON.stringify(data, null, 2));
    } catch (e) { setResult(e instanceof Error ? e.message : String(e)); }
    finally { setBusy(false); }
  }
  return <main>
    <h1>ParallelModel .NET workbench</h1>
    <input type="file" accept=".csv" onChange={e => setFile(e.target.files?.[0] ?? null)} />
    <button disabled={busy || !file} onClick={() => void run("upload")}>Upload dataset</button>
    <p>Edit the standalone command JSON using IDs from earlier responses.</p>
    <textarea rows={12} cols={60} value={command} onChange={e => setCommand(e.target.value)} />
    <button disabled={busy} onClick={() => void run("steps")}>Run standalone operation</button>
    <button disabled={busy} onClick={() => void run("pipeline-generate")}>Generate and train pipeline</button>
    <button disabled={busy || !file} onClick={() => void run("pipeline-upload")}>Upload and train pipeline</button>
    <pre aria-live="polite">{busy ? "Running…" : result}</pre>
  </main>;
}
```

Start the API from the solution directory and then run `npm run dev` in tutorial-ui. First generate or upload; copy returned blob IDs into the split command, then train, then predict. For text jobs use the text dataset and command. The pipeline buttons train a tree without requesting prediction; issue a prediction command using the returned model reference. This is a local teaching interface, not an authenticated public site. Deploy frontend and API behind a common origin with proper auth and authorization in production.
