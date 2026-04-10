import { tool } from "ai";
import { z } from "zod";
import { unsupported } from "../_shared/unsupported";

export const truncate = tool({
  description: "Output truncation utility (opencode-compatible signature).",
  inputSchema: z.object({
    text: z.string().describe("Text to truncate"),
    maxLines: z.number().optional().describe("Max lines"),
    maxBytes: z.number().optional().describe("Max bytes"),
    direction: z.enum(["head", "tail"]).optional().describe("Truncation direction"),
  }),
  execute: async () => {
    unsupported(
      "truncate",
      "opencode 的截断实现依赖其 TRUNCATION_DIR、ToolID 生成、AppFileSystem 与定时清理任务；当前 falcon 未集成这些机制，无法等价移植。",
    );
  },
});

