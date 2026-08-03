export interface CodeFeedbackRequest {
  problemTitle: string;
  problemDescription: string;
  sourceCode: string;
  language: string;
  passed: boolean;
  score: number;
}

export interface CodeFeedbackResponse {
  summary: string;
  strengths: string[];
  improvements: string[];
  complexity: {
    time: string;
    space: string;
  };
}

export interface DoubtAnswerRequest {
  doubtTitle: string;
  doubtContent: string;
  problemTitle?: string;
  problemDescription?: string;
}

export interface DoubtAnswerResponse {
  answer: string;
  explanation: string;
}

export interface AIProvider {
  generateCodeFeedback(request: CodeFeedbackRequest): Promise<CodeFeedbackResponse>;
  generateDoubtAnswer(request: DoubtAnswerRequest): Promise<DoubtAnswerResponse>;
}
