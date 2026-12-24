// Machine resources stay under home even when Linux moves the server config.
const machine = "~/.config/pi";
const serverConfigHome = "~/.config"; // Linux with custom XDG_CONFIG_HOME: set its absolute path here.
const server = `${serverConfigHome}/pi/server/default`;

export const agent = {
  id: "pi-roam",
  name: "Pi Roam",
  icon: "data:image/png;base64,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",
  dir: server,
  config: `${server}/models.json`,
  merge: ["providers"],
  notice: "在 Pi Roam 中选择模型。Agent ID 为 pi-roam 的插件只能同时启用一个。\nChoose a model in Pi Roam. Enable only one plugin with the agent ID pi-roam at a time.",
  library: {
    instructions: `${machine}/AGENTS.md`,
    skills: `${machine}/skills`,
    mcp: `${machine}/mcp.json`,
    mcpFormat: "claude",
  },
};

// Magpie: internal/agent/agents.go and internal/gateway/anthropic.go.
function messagesConfig(entry, gateway) {
  entry.api = "anthropic-messages";
  entry.baseUrl = gateway.url;
  const id = entry.id.toLowerCase();
  const version = /(?:^|[^a-z0-9])(?:claude-)?(?:opus|sonnet|haiku|fable|mythos)-(\d{1,2})(?:[-.](\d{1,2}))?(?:[^0-9]|$)/.exec(id)
    || /claude-(\d+)(?:[-.](\d))?-(?:opus|sonnet|haiku)/.exec(id);
  const major = version && Number(version[1]);
  const adaptiveClaude = major > 4 || (major === 4 && Number(version[2]) >= 6);
  const gemini = /gemini-(\d+)/.exec(id);
  if (adaptiveClaude || /glm-5\.[23](?:$|[-.:/\[])/.test(id) || (gemini && Number(gemini[1]) >= 3)) {
    entry.compat = { forceAdaptiveThinking: true };
  }
  if (entry.thinkingLevelMap?.off === null && (version || /(?:^|[/.:-])claude-/.test(id))) {
    // An omitted off allows Messages to disable thinking. null hides that choice.
    delete entry.thinkingLevelMap.off;
  }
}

function thinkingLevels(efforts) {
  const levels = {};
  for (const level of ["off", "minimal", "low", "medium", "high", "xhigh", "max"]) {
    const wanted = level === "off" ? "none" : level;
    const alias = level === "low" ? "light" : level === "xhigh" ? "extra_high" : null;
    levels[level] = efforts.includes(wanted) ? wanted
      : efforts.find(e => alias && e.toLowerCase() === alias) ?? null;
  }
  return levels;
}

// Magpie sends decimal USD per token. Pi requires all four rates per million.
function rate(value) {
  return Number(`${value}e6`);
}

function modelEntry(model, gateway) {
  const { id, context, output, pricing } = model;
  const efforts = model.efforts ?? [];
  const endpoints = model.native_endpoints ?? [];
  const entry = { id, name: model.name || id };
  if (efforts.length) entry.thinkingLevelMap = thinkingLevels(efforts);
  if (efforts.length || typeof model.reasoning === "boolean") {
    entry.reasoning = efforts.length > 0 || model.reasoning;
  }
  if (model.images) entry.input = ["text", "image"];
  if (context > 0) entry.contextWindow = context;
  if (output > 0) entry.maxTokens = context > 0 ? Math.min(context, output) : output;
  if (pricing) {
    const cost = {
      input: rate(pricing.prompt), output: rate(pricing.completion),
      cacheRead: rate(pricing.input_cache_read ?? "0"),
      cacheWrite: rate(pricing.input_cache_write ?? "0"),
    };
    if (Object.values(cost).every(Number.isFinite)) entry.cost = cost;
  }

  const name = id.slice(id.lastIndexOf("/") + 1).toLowerCase();
  const claude = name.startsWith("claude") || name.includes("anthropic.claude");
  const messages = endpoints.includes("/v1/messages");
  const responses = endpoints.includes("/v1/responses");
  if (messages && (claude || !responses)) {
    messagesConfig(entry, gateway);
    if (name.startsWith("claude")) entry.promptCache = { short: 300, long: 3600 };
  } else if (responses) {
    entry.api = "openai-responses";
    entry.compat = { supportsStrictMode: true, supportsOpenAIGrammarTools: true };
    if (name.startsWith("gpt")) entry.promptCache = { short: 300 };
  }
  return entry;
}

export function connect({ gateway, models }) {
  return {
    providers: {
      magpie: {
        name: "magpie",
        api: "openai-completions",
        baseUrl: gateway.v1,
        apiKey: gateway.key,
        compat: { sendSessionAffinityHeaders: true },
        models: models.map(model => modelEntry(model, gateway)),
      },
    },
  };
}
