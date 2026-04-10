import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const multiedit = tool({
  description: toolDescription(import.meta.url, "./multiedit.txt"),
  inputSchema: z.object({
    filePath: z.string().describe("The absolute path to the file to modify"),
    edits: z
      .array(
        z.object({
          filePath: z.string().describe("The absolute path to the file to modify"),
          oldString: z.string().describe("The text to replace"),
          newString: z.string().describe("The text to replace it with (must be different from oldString)"),
          replaceAll: z.boolean().optional().describe("Replace all occurrences of oldString (default false)"),
        }),
      )
      .describe("Array of edit operations to perform sequentially on the file"),
  }),
  execute: async () => {
    unsupported(
      "multiedit",
      "原实现复用 opencode 的 edit 工具与其依赖（LSP/Format/Bus/FileWatcher/FileTime 等）；当前 falcon 未集成，无法等价移植。",
    );
  },
});

