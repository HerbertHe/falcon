export function unsupported(toolId: string, reason: string): never {
  throw new Error(`工具 "${toolId}" 无法移植到当前项目：${reason}`);
}

