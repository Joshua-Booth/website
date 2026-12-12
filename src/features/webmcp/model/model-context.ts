type ToolInput = Readonly<Record<string, unknown>>;

/** The parts of WebMCP's `document.modelContext` this site uses. */
export interface ModelContextTool {
  name: string;
  title: string;
  description: string;
  inputSchema: object;
  annotations: { readOnlyHint: boolean };
  execute: (
    input: ToolInput,
    options: { signal: AbortSignal }
  ) => Promise<unknown>;
}

export interface ModelContext {
  registerTool(
    tool: ModelContextTool,
    options: { signal: AbortSignal }
  ): Promise<void>;
}

declare global {
  interface Document {
    readonly modelContext?: ModelContext;
  }
}
