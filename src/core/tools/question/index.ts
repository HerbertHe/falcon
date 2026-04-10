import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const question = tool({
  description: toolDescription(import.meta.url, "./question.txt"),
  inputSchema: z.object({
    questions: z.array(z.any()).describe("Questions to ask"),
  }),
  execute: async () => {
    unsupported(
      "question",
      "原实现依赖 opencode 的 Question 服务（交互式 UI/会话持久化）与 Effect runtime；当前 falcon 未集成，无法等价移植。",
    );
  },
});

