import { tool } from "ai";
import { z } from "zod";

import { toolDescription } from "../_shared/description";

const API_CONFIG = {
  BASE_URL: "https://mcp.exa.ai",
  ENDPOINTS: {
    SEARCH: "/mcp",
  },
  DEFAULT_NUM_RESULTS: 8,
} as const;

const inputSchema = z.object({
  query: z.string().describe("Websearch query"),
  numResults: z.number().optional().describe("Number of search results to return (default: 8)"),
  livecrawl: z
    .enum(["fallback", "preferred"])
    .optional()
    .describe(
      "Live crawl mode - 'fallback': use live crawling as backup if cached content unavailable, 'preferred': prioritize live crawling (default: 'fallback')",
    ),
  type: z
    .enum(["auto", "fast", "deep"])
    .optional()
    .describe("Search type - 'auto': balanced search (default), 'fast': quick results, 'deep': comprehensive search"),
  contextMaxCharacters: z
    .number()
    .optional()
    .describe("Maximum characters for context string optimized for LLMs (default: 10000)"),
});

interface McpSearchRequest {
  jsonrpc: "2.0";
  id: number;
  method: "tools/call";
  params: {
    name: "web_search_exa";
    arguments: {
      query: string;
      numResults?: number;
      livecrawl?: "fallback" | "preferred";
      type?: "auto" | "fast" | "deep";
      contextMaxCharacters?: number;
    };
  };
}

interface McpSearchResponse {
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

export const websearch = tool({
  description: toolDescription(import.meta.url, "./websearch.txt"),
  inputSchema,
  execute: async (params, ctx) => {
    const searchRequest: McpSearchRequest = {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: "web_search_exa",
        arguments: {
          query: params.query,
          type: params.type || "auto",
          numResults: params.numResults || API_CONFIG.DEFAULT_NUM_RESULTS,
          livecrawl: params.livecrawl || "fallback",
          contextMaxCharacters: params.contextMaxCharacters,
        },
      },
    };

    const { signal, cleanup } = abortAfter(25_000, ctx?.abortSignal);

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SEARCH}`, {
        method: "POST",
        headers: {
          accept: "application/json, text/event-stream",
          "content-type": "application/json",
        },
        body: JSON.stringify(searchRequest),
        signal,
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        throw new Error(`Search error (${response.status}): ${errorText}`);
      }

      const responseText = await response.text();
      const lines = responseText.split("\n");
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const data: McpSearchResponse = JSON.parse(line.substring(6));
        const text = data.result?.content?.[0]?.text;
        if (text) {
          return { title: `Web search: ${params.query}`, output: text, metadata: {} };
        }
      }

      return {
        title: `Web search: ${params.query}`,
        output: "No search results found. Please try a different query.",
        metadata: {},
      };
    } catch (error) {
      if (error instanceof Error && (error.name === "AbortError" || error.message === "timeout")) {
        throw new Error("Search request timed out");
      }
      throw error;
    } finally {
      cleanup();
    }
  },
});

