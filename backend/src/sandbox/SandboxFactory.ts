import { env } from '../config/env';
import { CodeExecutionProvider } from './CodeExecutionProvider';
import { DisabledSandboxProvider } from './DisabledSandboxProvider';
import { LocalDockerSandboxProvider } from './LocalDockerSandboxProvider';
import { RemotePistonSandboxProvider } from './RemotePistonSandboxProvider';

export class SandboxFactory {
  private static instance: CodeExecutionProvider | null = null;

  public static getProvider(): CodeExecutionProvider {
    if (this.instance) {
      return this.instance;
    }

    switch (env.CODE_EXECUTION_PROVIDER) {
      case 'docker':
        this.instance = new LocalDockerSandboxProvider();
        break;

      case 'piston':
        this.instance = new RemotePistonSandboxProvider(
          env.SANDBOX_API_URL,
          env.SANDBOX_API_KEY
        );
        break;

      case 'disabled':
      default:
        this.instance = new DisabledSandboxProvider(
          'Code execution is disabled by server configuration.'
        );
        break;
    }

    return this.instance;
  }

  public static setProvider(provider: CodeExecutionProvider): void {
    this.instance = provider;
  }
}
