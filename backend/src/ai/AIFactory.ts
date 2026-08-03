import { AIProvider } from './AIProvider';
import { GeminiAIProvider } from './GeminiAIProvider';

export class AIFactory {
  private static instance: AIProvider | null = null;

  public static getProvider(): AIProvider {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new GeminiAIProvider();
    return this.instance;
  }

  public static setProvider(provider: AIProvider): void {
    this.instance = provider;
  }
}
