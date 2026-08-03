import { spawn } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { CodeExecutionProvider, ExecutionRequest, ExecutionResult } from './CodeExecutionProvider';

export class LocalDockerSandboxProvider implements CodeExecutionProvider {
  private readonly dockerImage: string;

  constructor(dockerImage = 'node:20-alpine') {
    this.dockerImage = dockerImage;
  }

  async execute(request: ExecutionRequest): Promise<ExecutionResult> {
    const startTime = Date.now();
    const timeoutMs = request.timeoutMs || 5000;

    // Create temporary work directory inside OS temp
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sandbox-'));
    const codeFile = path.join(tmpDir, 'script.js');
    const stdinFile = path.join(tmpDir, 'input.txt');

    fs.writeFileSync(codeFile, request.sourceCode, 'utf-8');
    fs.writeFileSync(stdinFile, request.stdin || '', 'utf-8');

    // Security flags for isolated container execution
    const dockerArgs = [
      'run',
      '--rm',
      '--network', 'none',
      '--memory', '128m',
      '--cpus', '0.5',
      '--pids-limit', '64',
      '-v', `${tmpDir}:/sandbox:ro`,
      '-w', '/sandbox',
      this.dockerImage,
      'sh', '-c', `node script.js < input.txt`,
    ];

    return new Promise<ExecutionResult>((resolve) => {
      let stdout = '';
      let stderr = '';
      let killedByTimeout = false;

      const proc = spawn('docker', dockerArgs, { windowsHide: true });

      const timer = setTimeout(() => {
        killedByTimeout = true;
        proc.kill('SIGKILL');
      }, timeoutMs);

      proc.stdout.on('data', (data) => {
        if (stdout.length < 20000) {
          stdout += data.toString();
        }
      });

      proc.stderr.on('data', (data) => {
        if (stderr.length < 20000) {
          stderr += data.toString();
        }
      });

      proc.on('error', (err) => {
        clearTimeout(timer);
        this.cleanup(tmpDir);
        resolve({
          stdout: '',
          stderr: `Docker spawn error: ${err.message}`,
          exitCode: 1,
          executionTimeMs: Date.now() - startTime,
          status: 'ERROR',
          error: err.message,
        });
      });

      proc.on('close', (code) => {
        clearTimeout(timer);
        this.cleanup(tmpDir);
        const executionTimeMs = Date.now() - startTime;

        if (killedByTimeout) {
          return resolve({
            stdout,
            stderr: 'Execution timed out.',
            exitCode: 124,
            executionTimeMs,
            status: 'TIMEOUT',
            error: 'Execution timed out',
          });
        }

        const exitCode = code ?? 1;
        const status = exitCode === 0 ? 'SUCCESS' : 'RUNTIME_ERROR';

        resolve({
          stdout: stdout.substring(0, 10240),
          stderr: stderr.substring(0, 10240),
          exitCode,
          executionTimeMs,
          status,
        });
      });
    });
  }

  private cleanup(dirPath: string) {
    try {
      fs.rmSync(dirPath, { recursive: true, force: true });
    } catch {
      // Ignore temp file cleanup errors
    }
  }
}
