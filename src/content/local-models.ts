// Scores are copied from the linked model-card evaluation tables, not measured on local devices.
type Metric = "swe" | "mcp" | "hle" | "code";
type LocalModel = { name: string; details: string; memory: string; scores: Partial<Record<Metric, number>>; source: string };
export const localMetrics: { key: Metric; label: string; name: string }[] = [
  { key: "swe", label: "Coding agent", name: "SWE-bench Verified" },
  { key: "mcp", label: "Tool use", name: "MCP-Atlas public" },
  { key: "hle", label: "Reasoning", name: "HLE / HLE-Diamond" },
  { key: "code", label: "Coding", name: "LiveCodeBench v6" },
];
const inkling = "https://huggingface.co/thinkingmachines/Inkling-2-Mini#5-evaluations";
const qwen = "https://huggingface.co/Qwen/Qwen3.6-35B-A3B#benchmark-results";
export const localModels: LocalModel[] = [
  { name: "Inkling 2 Mini", details: "Thinking Machines · 26.4B MoE", memory: "32 GB", scores: { swe: 79.2, mcp: 82.7, hle: 15.2 }, source: inkling },
  { name: "Qwen3.8 27B", details: "Qwen · 27B dense", memory: "32 GB", scores: { swe: 77.8, mcp: 77.3, hle: 15.3, code: 90.3 }, source: inkling },
  { name: "Qwen3.6 35B-A3B", details: "Qwen · 35B MoE", memory: "32 GB", scores: { swe: 73.4, mcp: 62.8, hle: 21.4, code: 80.4 }, source: qwen },
  { name: "Gemma 4 26B-A4B", details: "Google · 26B MoE", memory: "32 GB", scores: { swe: 17.4, mcp: 50, hle: 8.7, code: 77.1 }, source: qwen },
  { name: "Qwen3.5 35B-A3B", details: "Qwen · 35B MoE", memory: "32 GB", scores: { swe: 70, mcp: 62.4, hle: 22.4, code: 74.6 }, source: qwen },
  { name: "Qwen3.5 27B", details: "Qwen · 27B dense", memory: "32 GB", scores: { swe: 75, mcp: 68.4, hle: 24.3, code: 80.7 }, source: qwen },
  { name: "Gemma 4 31B", details: "Google · 31B dense", memory: "32 GB", scores: { swe: 46.1, mcp: 54.2, hle: 7.2 }, source: inkling },
  { name: "Qwen3-Coder-Next", details: "Qwen · 80B MoE", memory: "64 GB", scores: { swe: 70.6 }, source: "https://huggingface.co/Qwen/Qwen3-Coder-Next" },
  { name: "Qwen3.5 9B", details: "Qwen · 9B dense", memory: "32 GB or less", scores: { code: 65.6 }, source: "https://huggingface.co/Qwen/Qwen3.5-4B#benchmark-results" },
  { name: "Nemotron 3.5 Super VL", details: "NVIDIA · 124.5B MoE", memory: "128 GB", scores: { swe: 71.1, mcp: 67.7, hle: 8.8 }, source: inkling },
];
