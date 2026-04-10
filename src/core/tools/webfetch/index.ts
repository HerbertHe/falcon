import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const webfetch = tool({
  description: toolDescription(import.meta.url, "./webfetch.txt"),
  inputSchema: z.object({
    url: z.string().describe("The URL to fetch content from"),
    format: z
      .enum(["text", "markdown", "html"])
      .default("markdown")
      .describe("The format to return the content in (text, markdown, or html). Defaults to markdown."),
    timeout: z.number().describe("Optional timeout in seconds (max 120)").optional(),
  }),
  execute: async () => {
    unsupported(
      "webfetch",
      "原实现依赖 Turndown 与 HTMLRewriter（非 Node 标准 API）以及 opencode 的 abort 工具；当前 falcon 环境无法等价支持，故不做替代实现。",
    );
  },
});

