import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const bash = tool({
  description: toolDescription(import.meta.url, "./bash.txt"),
  inputSchema: z.object({
    command: z.string().describe("The command to execute"),
    timeout: z.number().describe("Optional timeout in milliseconds").optional(),
    workdir: z
      .string()
      .describe("The working directory to run the command in. Defaults to the current directory.")
      .optional(),
    description: z
      .string()
      .describe("Clear, concise description of what this command does in 5-10 words."),
  }),
  execute: async () => {
    unsupported(
      "bash",
      "原实现依赖 opencode 的权限系统、插件系统、web-tree-sitter 解析与 Effect runtime；当前 falcon 项目未集成这些运行时与依赖，无法等价转换。",
    );
  },
});

