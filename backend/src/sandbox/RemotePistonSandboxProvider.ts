import { CodeExecutionProvider, ExecutionRequest, ExecutionResult, ExecutionStatus } from './CodeExecutionProvider';

export class RemotePistonSandboxProvider implements CodeExecutionProvider {
  private readonly apiUrl: string;
  private readonly apiKey?: string;

  constructor(apiUrl = 'https://emkc.org/api/v2/piston', apiKey?: string) {
    this.apiUrl = apiUrl.replace(/\/$/, '');
    this.apiKey = apiKey;
  }

  async execute(request: ExecutionRequest): Promise<ExecutionResult> {
    const startTime = Date.now();
    const timeoutMs = request.timeoutMs || 5000;

    // Normalize language alias
    let lang = request.language.toLowerCase();
    if (lang === 'js' || lang === 'javascript') {
      lang = 'javascript';
    } else if (lang === 'py' || lang === 'python') {
      lang = 'python';
    }

    const payload = {
      language: lang,
      version: '*',
      files: [
        {
          name: lang === 'python' ? 'main.py' : 'main.js',
          content: request.sourceCode,
        },
      ],
      stdin: request.stdin || '',
      run_timeout: Math.min(timeoutMs, 10000),
      compile_timeout: 5000,
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (this.apiKey) {
      headers['Authorization'] = this.apiKey;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs + 2000);

    try {
      const response = await fetch(`${this.apiUrl}/execute`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        const errText = await response.text().catch(() => 'Unknown sandbox error');
        return {
          stdout: '',
          stderr: `Remote sandbox HTTP error ${response.status}: ${errText}`,
          exitCode: 1,
          executionTimeMs: Date.now() - startTime,
          status: 'ERROR',
          error: `Remote sandbox HTTP ${response.status}`,
        };
      }

      const data = (await response.json()) as {
        run?: {
          stdout?: string;
          stderr?: string;
          code?: number;
          signal?: string;
          output?: string;
        };
        compile?: {
          stdout?: string;
          stderr?: string;
          code?: number;
        };
      };

      const executionTimeMs = Date.now() - startTime;

      if (data.compile && data.compile.code !== 0) {
        return {
          stdout: data.compile.stdout || '',
          stderr: data.compile.stderr || 'Compilation failed',
          exitCode: data.compile.code ?? 1,
          executionTimeMs,
          status: 'COMPILE_ERROR',
        };
      }

      const run = data.run || {};
      const exitCode = run.code ?? (run.signal ? 124 : 0);
      let status: ExecutionStatus = exitCode === 0 ? 'SUCCESS' : 'RUNTIME_ERROR';

      if (run.signal === 'SIGKILL' || run.signal === 'SIGTERM' || executionTimeMs > timeoutMs) {
        status = 'TIMEOUT';
      }

      // Truncate output if excessively long (max 10KB)
      const maxLen = 10 * 1024;
      let stdout = run.stdout || '';
      let stderr = run.stderr || '';

      if (stdout.length > maxLen) {
        stdout = stdout.substring(0, maxLen) + '\n[Output truncated...]';
      }
      if (stderr.length > maxLen) {
        stderr = stderr.substring(0, maxLen) + '\n[Error output truncated...]';
      }

      return {
        stdout,
        stderr,
        exitCode,
        executionTimeMs,
        status,
      };
    } catch (err: any) {
      clearTimeout(timer);
      const executionTimeMs = Date.now() - startTime;

      if (err.name === 'AbortError') {
        return {
          stdout: '',
          stderr: 'Execution timed out.',
          exitCode: 124,
          executionTimeMs,
          status: 'TIMEOUT',
          error: 'Execution timed out',
        };
      }

      return {
        stdout: '',
        stderr: err?.message || 'Remote execution network failure',
        exitCode: 1,
        executionTimeMs,
        status: 'ERROR',
        error: err?.message || 'Network failure',
      };
    }
  }
}
