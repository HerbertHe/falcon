import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const edit = tool({
  description: toolDescription(import.meta.url, "./edit.txt"),
  inputSchema: z.object({
    filePath: z.string().describe("The absolute path to the file to modify"),
    oldString: z.string().describe("The text to replace"),
    newString: z.string().describe("The text to replace it with (must be different from oldString)"),
    replaceAll: z.boolean().optional().describe("Replace all occurrences of oldString (default false)"),
  }),
  execute: async () => {
    unsupported(
      "edit",
      "原实现依赖 opencode 的 LSP/Format/Bus/FileWatcher/FileTime/Snapshot/Filesystem/Instance 与权限系统；当前 falcon 未集成这些模块，无法等价移植。",
    );
  },
});

