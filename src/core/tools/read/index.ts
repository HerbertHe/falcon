import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const read = tool({
  description: toolDescription(import.meta.url, "./read.txt"),
  inputSchema: z.object({
    filePath: z.string().describe("The absolute path to the file or directory to read"),
    offset: z.coerce.number().describe("The line number to start reading from (1-indexed)").optional(),
    limit: z.coerce.number().describe("The maximum number of lines to read (defaults to 2000)").optional(),
  }),
  execute: async () => {
    unsupported(
      "read",
      "原实现依赖 opencode 的 AppFileSystem/LSP/FileTime/Instruction/Instance 等服务及 Effect runtime；当前 falcon 未提供同等上下文与能力，无法无损移植。",
    );
  },
});

