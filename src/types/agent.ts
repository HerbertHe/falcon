import { ToolLoopAgentSettings } from "ai";

/**
 * Options for the FalconAgent
 */
export interface IFalconAgentOptions extends ToolLoopAgentSettings {
  name: string;
  description: string;
}
