import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const todowrite = tool({
  description: toolDescription(import.meta.url, "./todowrite.txt"),
  inputSchema: z.object({
    todos: z.array(z.any()).describe("The updated todo list"),
  }),
  execute: async () => {
    unsupported(
      "todowrite",
      "原实现依赖 opencode 的 Todo 会话存储与 Effect runtime；当前 falcon 未集成，无法等价移植。",
    );
  },
});

