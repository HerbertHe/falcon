import { tool } from "ai";
import { z } from "zod";
import path from "node:path";

import { toolDescription } from "../_shared/description";
import { Ripgrep } from "../../utils/file/ripgrep";
import { Filesystem } from "../../utils/filesystem";

export const glob = tool({
  description: toolDescription(import.meta.url, "./glob.txt"),
  inputSchema: z.object({
    pattern: z.string().describe("The glob pattern to match files against"),
    path: z
      .string()
      .optional()
      .describe(
        'The directory to search in. If not specified, the current working directory will be used. IMPORTANT: Omit this field to use the default directory. DO NOT enter "undefined" or "null" - simply omit it for the default behavior. Must be a valid directory path if provided.',
      ),
  }),
  execute: async (params, ctx) => {
    const base = process.cwd();
    const search = path.resolve(base, params.path ?? ".");

    const limit = 100;
    const files: Array<{ path: string; mtime: number }> = [];
    let truncated = false;

    for await (const file of Ripgrep.files({
      cwd: search,
      glob: [params.pattern],
      signal: ctx?.abortSignal,
    })) {
      if (files.length >= limit) {
        truncated = true;
        break;
      }
      const full = path.resolve(search, file);
      const stats = Filesystem.stat(full)?.mtime.getTime() ?? 0;
      files.push({ path: full, mtime: stats });
    }

    files.sort((a, b) => b.mtime - a.mtime);

    const output: string[] = [];
    if (files.length === 0) {
      output.push("No files found");
    } else {
      output.push(...files.map((f) => f.path));
      if (truncated) {
        output.push("");
        output.push(
          `(Results are truncated: showing first ${limit} results. Consider using a more specific path or pattern.)`,
        );
      }
    }

    return {
      title: path.relative(base, search) || ".",
      metadata: {
        count: files.length,
        truncated,
      },
      output: output.join("\n"),
    };
  },
});

