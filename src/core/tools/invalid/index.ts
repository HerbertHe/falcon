import { tool } from "ai";
import { z } from "zod";

export const invalid = tool({
  description: "Do not use",
  inputSchema: z.object({
    tool: z.string(),
    error: z.string(),
  }),
  execute: async ({ error }) => {
    return {
      title: "Invalid Tool",
      output: `The arguments provided to the tool are invalid: ${error}`,
      metadata: {},
    };
  },
});

