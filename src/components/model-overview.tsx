"use client";

import { useState } from "react";
import { ModelCatalogTable, type ModelCatalogRow } from "./model-catalog-table";
import { localModels, localMetrics } from "@/content/local-models";

export function ModelOverview({ rows }: { rows: ModelCatalogRow[] }) {
  const [view, setView] = useState<"frontier" | "local">("frontier");
  return <>
    <div className="model-view-switch" role="group" aria-label="Model overview">
      <button type="button" aria-pressed={view === "frontier"} onClick={() => setView("frontier")}>Frontier models</button>
      <button type="button" aria-pressed={view === "local"} onClick={() => setView("local")}>Local models</button>
    </div>
    {view === "frontier" ? <ModelCatalogTable rows={rows} /> : <LocalModels />}
  </>;
}

function LocalModels() {
  return <section className="model-table-section local-models" aria-labelledby="local-models-title">
    <div className="section-heading model-table-heading"><div><h2 id="local-models-title">Local model comparison</h2><p>Ten open-weight models to explore on your own hardware, from 32 GB systems to larger 64–128 GB setups.</p></div><span className="small muted">10 models</span></div>
    <p className="local-intro">Memory bands are approximate starting points for quantized weights, not guarantees. Context, apps, runtime and quantization add overhead; larger contexts can need substantially more memory. Local setup is required.</p>
    <div className="local-scroll" tabIndex={0} role="region" aria-label="Local models and benchmarks; scroll horizontally to see all columns">
      <table className="model-catalog-table local-table"><caption className="sr-only">Local models, indicative unified memory and four benchmark results</caption>
        <thead><tr><th scope="col">Model</th><th scope="col">Starting memory<small>Indicative Q4 / mixed precision</small></th>{localMetrics.map(metric => <th scope="col" key={metric.key}>{metric.label}<small>{metric.name}</small></th>)}<th scope="col">Evidence</th></tr></thead>
        <tbody>{localModels.map(model => <tr key={model.name}><th scope="row"><strong>{model.name}</strong><small>{model.details}</small></th><td>{model.memory}</td>{localMetrics.map(metric => <td key={metric.key}>{model.scores[metric.key] == null ? <span className="empty-value">—</span> : <span className="benchmark-value">{model.scores[metric.key]}%</span>}</td>)}<td><a className="text-button" href={model.source} target="_blank" rel="noreferrer">Results ↗</a></td></tr>)}</tbody>
      </table>
    </div>
    <p className="results-footnote model-table-note">Results are reported by model developers, checked 3 December 2026. A dash means no compatible result was found in the cited table. Evaluators, agents, prompts and precision differ between sources; use scores as indicators, not a strict ranking. Local quantization and hardware can change results. The Qwen evaluation uses its own agent scaffold for SWE-bench; the Thinking Machines evaluation uses bash-only, and Qwen3-Coder-Next uses SWE-agent. HLE and HLE-Diamond are distinct evaluations. Qwen3.8 LiveCodeBench v6 comes from <a href="https://huggingface.co/Qwen/Qwen3.8-27B#benchmark-results" target="_blank" rel="noreferrer">Qwen’s model card</a>. See each source for settings.</p>
    <p className="results-footnote">The existing <a className="text-button" href="/models/qwen-nonthinking">Qwen3-30B-A3B setup guidance</a> remains available in the catalog.</p>
  </section>;
}
