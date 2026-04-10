import { tool } from "ai";
import { z } from "zod";
import { unsupported } from "../_shared/unsupported";

export const skill = tool({
  description: "Load a specialized skill (opencode-compatible signature).",
  inputSchema: z.object({
    name: z.string().describe("The name of the skill from available_skills"),
  }),
  execute: async () => {
    unsupported(
      "skill",
      "原实现依赖 opencode 的 Skill 发现/加载逻辑、Ripgrep 文件枚举与权限系统；当前 falcon 未集成，无法等价移植。",
    );
  },
});

