import { CodeExecutionProvider, ExecutionRequest, ExecutionResult, ExecutionStatus } from './CodeExecutionProvider';
import { spawnSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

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

    // Normalize language alias & filename for Piston execution
    let lang = request.language.toLowerCase();
    let fileName = 'main.txt';

    if (lang === 'js' || lang === 'javascript') {
      lang = 'javascript';
      fileName = 'main.js';
    } else if (lang === 'py' || lang === 'python') {
      lang = 'python';
      fileName = 'main.py';
    } else if (lang === 'cpp' || lang === 'c++') {
      lang = 'c++';
      fileName = 'main.cpp';
    } else if (lang === 'c') {
      lang = 'c';
      fileName = 'main.c';
    } else if (lang === 'java') {
      lang = 'java';
      fileName = 'Main.java';
    }

    const payload = {
      language: lang,
      version: '*',
      files: [
        {
          name: fileName,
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
        // Fall back to local execution engine if remote Piston endpoint is unauthenticated/rate limited
        return this.executeLocalFallback(request, startTime);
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

      if (err.name === 'AbortError') {
        return {
          stdout: '',
          stderr: 'Execution timed out.',
          exitCode: 124,
          executionTimeMs: Date.now() - startTime,
          status: 'TIMEOUT',
          error: 'Execution timed out',
        };
      }

      // Fall back to local execution engine on network failure
      return this.executeLocalFallback(request, startTime);
    }
  }

  private executeLocalFallback(request: ExecutionRequest, startTime: number): ExecutionResult {
    const lang = request.language.toLowerCase();
    const timeout = request.timeoutMs || 5000;
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gradedai-'));

    try {
      if (lang === 'js' || lang === 'javascript') {
        const filePath = path.join(tempDir, 'main.js');
        fs.writeFileSync(filePath, request.sourceCode);

        const res = spawnSync(process.execPath, [filePath], {
          input: request.stdin || '',
          encoding: 'utf-8',
          timeout,
        });

        return {
          stdout: (res.stdout || '').trim(),
          stderr: res.stderr || '',
          exitCode: res.status ?? 0,
          executionTimeMs: Date.now() - startTime,
          status: res.status === 0 ? 'SUCCESS' : 'RUNTIME_ERROR',
        };
      }

      if (lang === 'py' || lang === 'python') {
        const filePath = path.join(tempDir, 'main.py');
        fs.writeFileSync(filePath, request.sourceCode);

        const res = spawnSync('python', [filePath], {
          input: request.stdin || '',
          encoding: 'utf-8',
          timeout,
        });

        return {
          stdout: (res.stdout || '').trim(),
          stderr: res.stderr || '',
          exitCode: res.status ?? 0,
          executionTimeMs: Date.now() - startTime,
          status: res.status === 0 ? 'SUCCESS' : 'RUNTIME_ERROR',
        };
      }

      if (lang === 'c') {
        const srcPath = path.join(tempDir, 'main.c');
        const exePath = path.join(tempDir, 'main.exe');
        fs.writeFileSync(srcPath, request.sourceCode);

        const compile = spawnSync('gcc', [srcPath, '-o', exePath], { encoding: 'utf-8', timeout });
        if (compile.status !== 0) {
          return {
            stdout: compile.stdout || '',
            stderr: compile.stderr || 'Compilation failed',
            exitCode: compile.status ?? 1,
            executionTimeMs: Date.now() - startTime,
            status: 'COMPILE_ERROR',
          };
        }

        const run = spawnSync(exePath, [], { input: request.stdin || '', encoding: 'utf-8', timeout });
        return {
          stdout: (run.stdout || '').trim(),
          stderr: run.stderr || '',
          exitCode: run.status ?? 0,
          executionTimeMs: Date.now() - startTime,
          status: run.status === 0 ? 'SUCCESS' : 'RUNTIME_ERROR',
        };
      }

      if (lang === 'cpp' || lang === 'c++') {
        const srcPath = path.join(tempDir, 'main.cpp');
        const exePath = path.join(tempDir, 'main.exe');
        fs.writeFileSync(srcPath, request.sourceCode);

        const compile = spawnSync('g++', [srcPath, '-o', exePath], { encoding: 'utf-8', timeout });
        if (compile.status !== 0) {
          return {
            stdout: compile.stdout || '',
            stderr: compile.stderr || 'Compilation failed',
            exitCode: compile.status ?? 1,
            executionTimeMs: Date.now() - startTime,
            status: 'COMPILE_ERROR',
          };
        }

        const run = spawnSync(exePath, [], { input: request.stdin || '', encoding: 'utf-8', timeout });
        return {
          stdout: (run.stdout || '').trim(),
          stderr: run.stderr || '',
          exitCode: run.status ?? 0,
          executionTimeMs: Date.now() - startTime,
          status: run.status === 0 ? 'SUCCESS' : 'RUNTIME_ERROR',
        };
      }

      if (lang === 'java') {
        const srcPath = path.join(tempDir, 'Main.java');
        fs.writeFileSync(srcPath, request.sourceCode);

        const compile = spawnSync('javac', [srcPath], { encoding: 'utf-8', timeout });
        if (compile.status !== 0) {
          return {
            stdout: compile.stdout || '',
            stderr: compile.stderr || 'Java compilation failed',
            exitCode: compile.status ?? 1,
            executionTimeMs: Date.now() - startTime,
            status: 'COMPILE_ERROR',
          };
        }

        const run = spawnSync('java', ['-cp', tempDir, 'Main'], { input: request.stdin || '', encoding: 'utf-8', timeout });
        return {
          stdout: (run.stdout || '').trim(),
          stderr: run.stderr || '',
          exitCode: run.status ?? 0,
          executionTimeMs: Date.now() - startTime,
          status: run.status === 0 ? 'SUCCESS' : 'RUNTIME_ERROR',
        };
      }

      return {
        stdout: '',
        stderr: `Unsupported execution language: ${lang}`,
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        status: 'ERROR',
      };
    } catch (err: any) {
      return {
        stdout: '',
        stderr: err?.message || 'Local execution fallback error',
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        status: 'ERROR',
      };
    } finally {
      try {
        fs.rmSync(tempDir, { recursive: true, force: true });
      } catch (e) {}
    }
  }
}
