import { CodeExecutionProvider, ExecutionRequest, ExecutionResult } from './CodeExecutionProvider';

export class DisabledSandboxProvider implements CodeExecutionProvider {
  private readonly reason: string;

  constructor(reason = 'Code execution is disabled on this server instance.') {
    this.reason = reason;
  }

  async execute(_request: ExecutionRequest): Promise<ExecutionResult> {
    return {
      stdout: '',
      stderr: this.reason,
      exitCode: 1,
      executionTimeMs: 0,
      status: 'ERROR',
      error: this.reason,
    };
  }
}
