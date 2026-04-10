import { tool } from "ai";
import { z } from "zod";
import { toolDescription } from "../_shared/description";
import { unsupported } from "../_shared/unsupported";

export const lsp = tool({
  description: toolDescription(import.meta.url, "./lsp.txt"),
  inputSchema: z.object({
    operation: z
      .enum([
        "goToDefinition",
        "findReferences",
        "hover",
        "documentSymbol",
        "workspaceSymbol",
        "goToImplementation",
        "prepareCallHierarchy",
        "incomingCalls",
        "outgoingCalls",
      ])
      .describe("The LSP operation to perform"),
    filePath: z.string().describe("The absolute or relative path to the file"),
    line: z.number().int().min(1).describe("The line number (1-based, as shown in editors)"),
    character: z.number().int().min(1).describe("The character offset (1-based, as shown in editors)"),
  }),
  execute: async () => {
    unsupported("lsp", "原实现依赖 opencode 的 LSP 服务与工作区实例管理；当前 falcon 未集成这些模块，无法等价移植。");
  },
});

