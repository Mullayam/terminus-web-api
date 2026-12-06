export type AiProviderId = "groq" | "openrouter" | "nvidia" | "mistral" | "gemini";

export type ModelComplexity = "simple" | "moderate" | "hard";

export type ModelCapability =
  | "general"
  | "linux"
  | "security"
  | "coding"
  | "debugging"
  | "reasoning"
  | "planning"
  | "explanation"
  | "summarization"
  | "long-context";

export interface CatalogModel {
  id: string;
  name: string;
  description: string;
  bestFor: ModelCapability[];
  complexity: ModelComplexity;
  maxTokens: number;
  maxOutputTokens?: number;
  latencyMs: number;
  free: boolean;
  supportsTools: boolean;
  supportsInline: boolean;
  supportsHover: boolean;
}

export interface CatalogProvider {
  id: AiProviderId;
  name: string;
  icon: string;
  available: boolean;
  supportsTools: boolean;
  supportsInline: boolean;
  supportsHover: boolean;
  models: CatalogModel[];
}

export const MODEL_CATALOG: CatalogProvider[] = [
  {
    id: "groq",
    name: "Groq",
    icon: "groq",
    available: true,
    supportsTools: true,
    supportsInline: true,
    supportsHover: true,
    models: [
      {
        id: "openai/gpt-oss-safeguard-20b",
        name: "GPT-OSS Safeguard 20B (Groq)",
        description:
          "Policy-tuned sibling of the 20B and the fastest model measured. Prefer it for permission, secret, and hardening review, where the answer is a judgement against a rule.",
        bestFor: ["security", "linux"],
        complexity: "simple",
        maxTokens: 131072,
        latencyMs: 213,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "openai/gpt-oss-20b",
        name: "GPT-OSS 20B (Groq)",
        description:
          "Fastest tool-caller available. Use for routine tool selection, short answers, and simple lookups where latency matters more than depth.",
        bestFor: ["general", "linux", "summarization"],
        complexity: "simple",
        maxTokens: 131072,
        latencyMs: 569,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "openai/gpt-oss-120b",
        name: "GPT-OSS 120B (Groq)",
        description:
          "Large model at near-fast latency. The default for planning, diagnosis, and multi-step reasoning.",
        bestFor: ["reasoning", "planning", "linux", "coding", "debugging", "security", "explanation", "general"],
        complexity: "hard",
        maxTokens: 131072,
        latencyMs: 605,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "qwen/qwen3.8-27b",
        name: "Qwen 3.8 27B (Groq)",
        description: "Strong code comprehension and reliable multi-tool batching. Use for repository work, refactors, and test debugging.",
        bestFor: ["coding", "debugging", "reasoning", "explanation"],
        complexity: "hard",
        maxTokens: 131072,
        latencyMs: 572,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
    ],
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    icon: "openrouter",
    available: true,
    supportsTools: true,
    supportsInline: true,
    supportsHover: true,
    models: [
      {
        id: "nvidia/nemotron-3.5-super-vl:free",
        name: "Nemotron 3.5 Super VL (free)",
        description: "Fast free multimodal reasoning model with a 1M context window and tool calling.",
        bestFor: ["reasoning", "explanation", "long-context", "general"],
        complexity: "moderate",
        maxTokens: 1000000,
        latencyMs: 637,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
        name: "Nemotron 3 Nano Omni 30B Reasoning (free)",
        description: "Small free reasoning model with a 256K window.",
        bestFor: ["reasoning", "debugging"],
        complexity: "moderate",
        maxTokens: 256000,
        latencyMs: 687,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "liquid/lfm-3-1.7b:free",
        name: "LFM 3 1.7B (free)",
        description: "Very small and quick, free with a 256K window. Use as a fallback for trivial tool selection when Groq is rate-limited.",
        bestFor: ["general"],
        complexity: "simple",
        maxTokens: 262144,
        latencyMs: 708,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "baidu/ernie-5.5-flash-preview:free",
        name: "ERNIE 5.5 Flash Preview (free)",
        description: "Fast free model with a 1M context window and reliable tool calling.",
        bestFor: ["general", "coding", "linux", "long-context", "summarization"],
        complexity: "moderate",
        maxTokens: 1024000,
        latencyMs: 767,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "nvidia/nemotron-3.5-lightning:free",
        name: "Nemotron 3.5 Lightning (free)",
        description: "Fast with a 1M context window. Use when a large terminal buffer or long log needs to stay in context.",
        bestFor: ["general", "linux", "long-context", "summarization"],
        complexity: "moderate",
        maxTokens: 1000000,
        latencyMs: 896,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "scaledown/toolcall:free",
        name: "ScaleDown Toolcall (free)",
        description: "Tool-calling tuned free model with a 1M context window.",
        bestFor: ["general", "coding", "linux", "long-context"],
        complexity: "moderate",
        maxTokens: 1000000,
        latencyMs: 1309,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "recursive/flint-v1.1:free",
        name: "Flint 1.1 (free)",
        description: "Free tool-calling model with a 256K context window for coding and debugging.",
        bestFor: ["coding", "debugging", "reasoning"],
        complexity: "moderate",
        maxTokens: 262144,
        latencyMs: 1878,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "nvidia/nemotron-3-ultra-550b-a55b:free",
        name: "Nemotron 3 Ultra 550B (free)",
        description: "Largest free reasoning model, 1M context. Use for the hardest analysis when latency is acceptable.",
        bestFor: ["reasoning", "planning", "security", "long-context"],
        complexity: "hard",
        maxTokens: 1000000,
        latencyMs: 1895,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
    ],
  },
  {
    id: "nvidia",
    name: "NVIDIA NIM",
    icon: "nvidia",
    available: true,
    supportsTools: true,
    supportsInline: false,
    supportsHover: false,
    models: [
      {
        id: "openai/gpt-oss-20b",
        name: "GPT-OSS 20B (NVIDIA)",
        description: "Same weights as the Groq entry but ~4x slower. Last-resort fallback when both Groq and OpenRouter fail.",
        bestFor: ["general"],
        complexity: "simple",
        maxTokens: 131072,
        latencyMs: 2467,
        free: false,
        supportsTools: true,
        supportsInline: false,
        supportsHover: false,
      },
      {
        id: "nvidia/nemotron-3-nano-30b-a3b",
        name: "Nemotron 3 Nano 30B (NVIDIA)",
        description: "Answers in prose rather than calling tools, but keeps a 1M window and stays terse.",
        bestFor: ["general", "linux", "long-context", "summarization"],
        complexity: "simple",
        maxTokens: 1000000,
        latencyMs: 1535,
        free: false,
        supportsTools: false,
        supportsInline: false,
        supportsHover: false,
      },
    ],
  },
  {
    id: "mistral",
    name: "Mistral AI",
    icon: "mistral",
    available: true,
    supportsTools: true,
    supportsInline: true,
    supportsHover: true,
    models: [
      {
        id: "mistral-small-latest",
        name: "Mistral Small",
        description: "Quick general-purpose chat and completion model.",
        bestFor: ["general", "coding", "explanation"],
        complexity: "simple",
        maxTokens: 262144,
        latencyMs: 740,
        free: false,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "codestral-latest",
        name: "Codestral",
        description: "Code-tuned and the fastest Mistral entry.",
        bestFor: ["coding", "debugging", "explanation"],
        complexity: "moderate",
        maxTokens: 256000,
        latencyMs: 583,
        free: false,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "mistral-code-fim-latest",
        name: "Mistral Code FIM",
        description: "Fill-in-middle variant for insertion between existing code.",
        bestFor: ["coding"],
        complexity: "moderate",
        maxTokens: 256000,
        latencyMs: 740,
        free: false,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "ministral-3b-latest",
        name: "Ministral 3B",
        description: "Smallest and quickest Mistral model.",
        bestFor: ["general"],
        complexity: "simple",
        maxTokens: 131072,
        latencyMs: 519,
        free: false,
        supportsTools: true,
        supportsInline: true,
        supportsHover: false,
      },
      {
        id: "magistral-small-latest",
        name: "Magistral Small",
        description: "Reasoning-tuned with a 262k window.",
        bestFor: ["reasoning", "planning", "explanation", "long-context"],
        complexity: "hard",
        maxTokens: 262144,
        latencyMs: 709,
        free: false,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
    ],
  },
  {
    id: "gemini",
    name: "Google Gemini",
    icon: "gemini",
    available: true,
    supportsTools: true,
    supportsInline: true,
    supportsHover: true,
    models: [
      {
        id: "gemini-2.5-flash",
        name: "Gemini 2.5 Flash",
        description: "Google's fast model. Strong at explaining code, useful for hover documentation.",
        bestFor: ["general", "reasoning", "explanation", "summarization"],
        complexity: "moderate",
        maxTokens: 1048576,
        maxOutputTokens: 65536,
        latencyMs: 1431,
        free: true,
        supportsTools: true,
        supportsInline: true,
        supportsHover: true,
      },
      {
        id: "gemini-4-hydrogen",
        name: "Gemini 4 Hydrogen",
        description: "Google's flagship Gemini 4 model (1M context, 65k output). Strong at deep reasoning, coding, and planning.",
        bestFor: ["reasoning", "coding", "planning", "debugging", "explanation", "long-context"],
        complexity: "hard",
        maxTokens: 1048576,
        maxOutputTokens: 65536,
        latencyMs: 4512,
        free: false,
        supportsTools: true,
        supportsInline: false,
        supportsHover: false,
      },
      {
        id: "gemma-4-31b-it",
        name: "Gemma 4 31B IT",
        description: "Google's Gemma 4 31B instruction-tuned reasoning model (262K context, 32k output) served via Gemini API.",
        bestFor: ["reasoning", "explanation", "summarization"],
        complexity: "hard",
        maxTokens: 262144,
        maxOutputTokens: 32768,
        latencyMs: 38860,
        free: false,
        supportsTools: false,
        supportsInline: false,
        supportsHover: false,
      },
    ],
  },
];

export function getCatalogProvider(id: AiProviderId): CatalogProvider | undefined {
  return MODEL_CATALOG.find((p) => p.id === id);
}
