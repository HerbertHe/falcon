import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const write = tool({
  description: toolDescription(import.meta.url, "./write.txt"),
  inputSchema: z.object({
    content: z.string().describe("The content to write to the file"),
    filePath: z.string().describe("The absolute path to the file to write (must be absolute, not relative)"),
  }),
  execute: async () => {
    unsupported(
      "write",
      "原实现依赖 opencode 的 Filesystem/Format/LSP/Bus/FileWatcher/FileTime/Instance 与权限交互；当前 falcon 未集成这些模块，无法等价移植。",
    );
  },
});

