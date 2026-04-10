import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const apply_patch = tool({
  description: toolDescription(import.meta.url, "./apply_patch.txt"),
  inputSchema: z.object({
    patchText: z.string().describe("The full patch text that describes all changes to be made"),
  }),
  execute: async () => {
    unsupported(
      "apply_patch",
      "原实现依赖 opencode 的 Patch 解析/校验、LSP/Format/Bus/FileWatcher/Instance 与权限系统；当前 falcon 未包含这些内部模块，无法无损移植。",
    );
  },
});

