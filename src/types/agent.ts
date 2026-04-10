import type { ToolLoopAgentSettings } from "ai";

/**
 * Security options for the FalconAgent
 */
export interface IFalconAgentSecurity {
  enabled: boolean;
}

/**
 * Options for the FalconAgent
 */
export interface IFalconAgentOptions extends ToolLoopAgentSettings {
  name: string;
  description: string;
}
