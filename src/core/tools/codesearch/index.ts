import { tool } from "ai";
import { z } from "zod";

import { toolDescription } from "../_shared/description";

const API_CONFIG = {
  BASE_URL: "https://mcp.exa.ai",
  ENDPOINTS: {
    CONTEXT: "/mcp",
  },
} as const;

const inputSchema = z.object({
  query: z
    .string()
    .describe(
      "Search query to find relevant context for APIs, Libraries, and SDKs. For example, 'React useState hook examples', 'Python pandas dataframe filtering', 'Express.js middleware', 'Next js partial prerendering configuration'",
    ),
  tokensNum: z
    .number()
    .min(1000)
    .max(50000)
    .default(5000)
    .describe(
      "Number of tokens to return (1000-50000). Default is 5000 tokens. Adjust this value based on how much context you need - use lower values for focused queries and higher values for comprehensive documentation.",
    ),
});

interface McpCodeRequest {
  jsonrpc: "2.0";
  id: number;
  method: "tools/call";
  params: {
    name: "get_code_context_exa";
    arguments: {
      query: string;
      tokensNum: number;
    };
  };
}

interface McpCodeResponse {
  jsonrpc: string;
  result?: {
    content?: Array<{
      type: string;
      text: string;
    }>;
  };
}

function abortAfter(ms: number, external?: AbortSignal) {
  const controller = new AbortController();
  const onAbort = () => controller.abort(external?.reason ?? new Error("aborted"));
  if (external) {
    if (external.aborted) controller.abort(external.reason);
    else external.addEventListener("abort", onAbort, { once: true });
  }
  const timeout = setTimeout(() => controller.abort(new Error("timeout")), ms);
  const cleanup = () => {
    clearTimeout(timeout);
    if (external) external.removeEventListener("abort", onAbort);
  };
  return { signal: controller.signal, cleanup };
}

export const codesearch = tool({
  description: toolDescription(import.meta.url, "./codesearch.txt"),
  inputSchema,
  execute: async (params, ctx) => {
    const codeRequest: McpCodeRequest = {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: "get_code_context_exa",
        arguments: {
          query: params.query,
          tokensNum: params.tokensNum ?? 5000,
        },
      },
    };

    const { signal, cleanup } = abortAfter(30_000, ctx?.abortSignal);

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTEXT}`, {
        method: "POST",
        headers: {
          accept: "application/json, text/event-stream",
          "content-type": "application/json",
        },
        body: JSON.stringify(codeRequest),
        signal,
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(`Code search error (${response.status}): ${errorText}`);
      }

      const responseText = await response.text();
      const lines = responseText.split("\n");
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const data: McpCodeResponse = JSON.parse(line.substring(6));
        const text = data.result?.content?.[0]?.text;
        if (text) {
          return { title: `Code search: ${params.query}`, output: text, metadata: {} };
        }
      }

      return {
        title: `Code search: ${params.query}`,
        output:
          "No code snippets or documentation found. Please try a different query, be more specific about the library or programming concept, or check the spelling of framework names.",
        metadata: {},
      };
    } catch (error) {
      if (error instanceof Error && (error.name === "AbortError" || error.message === "timeout")) {
        throw new Error("Code search request timed out");
      }
      throw error;
    } finally {
      cleanup();
    }
  },
});

