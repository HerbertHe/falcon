import {
  ToolLoopAgent,
  type AgentCallParameters,
  type AgentStreamParameters,
  type ToolSet,
} from "ai";

import type { IFalconAgentOptions } from "../types";

class FalconAgent {
  /**
   * The options for the agent
   */
  #options: IFalconAgentOptions;

  /**
   * The agent instance
   */
  #agent: ToolLoopAgent;

  /**
   * Constructor for the FalconAgent
   * @param options - The options for the agent
   */
  constructor(options: IFalconAgentOptions) {
    this.#options = options;

    const { name, description, instructions, ...rest } = options;

    this.#agent = new ToolLoopAgent({
      ...rest,
      instructions: `
      Name: ${name}
      Description: ${description}
      Instructions: ${instructions}
      `,
    });
  }

  get options() {
    return this.#options;
  }

  /**
   * Stream the agent
   * @param options - The options for the stream
   * @returns The stream
   */
  stream(options: AgentStreamParameters<never, ToolSet>) {
    return this.#agent.stream(options);
  }

  /**
   * Generate the agent
   * @param options - The options for the generate
   * @returns The generate
   */
  generate(options: AgentCallParameters<never, ToolSet>) {
    return this.#agent.generate(options);
  }
}

export default FalconAgent;
