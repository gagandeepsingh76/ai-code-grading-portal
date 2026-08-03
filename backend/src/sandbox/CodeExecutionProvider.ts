export interface ExecutionRequest {
  language: string;
  sourceCode: string;
  stdin?: string;
  timeoutMs?: number;
}

export type ExecutionStatus = 'SUCCESS' | 'COMPILE_ERROR' | 'RUNTIME_ERROR' | 'TIMEOUT' | 'ERROR';

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTimeMs: number;
  status: ExecutionStatus;
  error?: string;
}

export interface CodeExecutionProvider {
  execute(request: ExecutionRequest): Promise<ExecutionResult>;
}
