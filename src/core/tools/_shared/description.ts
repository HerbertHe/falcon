import { readFileSync } from "node:fs";

export function toolDescription(metaUrl: string, relativePath: string) {
  return readFileSync(new URL(relativePath, metaUrl), "utf-8").trim();
}

