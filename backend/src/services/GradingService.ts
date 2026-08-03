import { prisma } from '../config/prisma';
import { SandboxFactory } from '../sandbox/SandboxFactory';
import { AIFactory } from '../ai/AIFactory';

export interface RunTestRequest {
  problemId: string;
  code: string;
  language?: string;
}

export interface SubmitCodeRequest {
  userId: string;
  problemId: string;
  code: string;
  language?: string;
}

export interface TestResultResponse {
  testCaseId: string;
  passed: boolean;
  actualOutput: string;
  error?: string;
  executionTimeMs: number;
  input?: string;
  expectedOutput?: string;
  isHidden: boolean;
}

export interface RunResultResponse {
  totalTests: number;
  passedTests: number;
  results: TestResultResponse[];
}

export interface SubmissionResultResponse {
  submissionId: string;
  status: string;
  score: number;
  passedTests: number;
  totalTests: number;
  executionTime: number;
  sampleResults: TestResultResponse[];
  aiFeedback?: {
    summary: string;
    strengths: string[];
    improvements: string[];
    complexity: { time: string; space: string };
  } | null;
}

export class GradingService {
  /**
   * RUN: Executes code against sample (public) test cases only.
   */
  public static async runSampleTests(req: RunTestRequest): Promise<RunResultResponse> {
    const problem = await prisma.problem.findUnique({
      where: { id: req.problemId },
      include: {
        testCases: {
          where: { isHidden: false },
        },
      },
    });

    if (!problem) {
      throw new Error('Problem not found');
    }

    if (problem.testCases.length === 0) {
      throw new Error('No sample test cases configured for this problem.');
    }

    const sandbox = SandboxFactory.getProvider();
    const results: TestResultResponse[] = [];
    let passedCount = 0;

    for (const testCase of problem.testCases) {
      const execResult = await sandbox.execute({
        language: req.language || problem.language,
        sourceCode: req.code,
        stdin: testCase.input,
        timeoutMs: 5000,
      });

      const normalizedActual = (execResult.stdout || '').trim();
      const normalizedExpected = (testCase.expectedOutput || '').trim();
      const passed = execResult.status === 'SUCCESS' && normalizedActual === normalizedExpected;

      if (passed) passedCount++;

      results.push({
        testCaseId: testCase.id,
        passed,
        actualOutput: normalizedActual,
        error: execResult.stderr || execResult.error || undefined,
        executionTimeMs: execResult.executionTimeMs,
        input: testCase.input,
        expectedOutput: testCase.expectedOutput,
        isHidden: false,
      });
    }

    return {
      totalTests: problem.testCases.length,
      passedTests: passedCount,
      results,
    };
  }

  /**
   * SUBMIT: Executes code against ALL (sample + hidden) test cases, persists submission,
   * calculates score deterministically, and triggers AI qualitative feedback.
   */
  public static async submitCode(req: SubmitCodeRequest): Promise<SubmissionResultResponse> {
    const problem = await prisma.problem.findUnique({
      where: { id: req.problemId },
      include: {
        testCases: true,
      },
    });

    if (!problem) {
      throw new Error('Problem not found');
    }

    if (problem.testCases.length === 0) {
      throw new Error('No test cases configured for this problem.');
    }

    // 1. Create initial Submission record in QUEUED status
    const submission = await prisma.submission.create({
      data: {
        userId: req.userId,
        problemId: req.problemId,
        code: req.code,
        language: req.language || problem.language,
        status: 'RUNNING',
      },
    });

    const sandbox = SandboxFactory.getProvider();
    const testResultsToCreate: Array<{
      submissionId: string;
      testCaseId: string;
      passed: boolean;
      actualOutput: string;
      error?: string;
      executionTime: number;
    }> = [];

    const sampleResultsForStudent: TestResultResponse[] = [];
    let passedCount = 0;
    let totalExecTime = 0;

    for (const testCase of problem.testCases) {
      const execResult = await sandbox.execute({
        language: req.language || problem.language,
        sourceCode: req.code,
        stdin: testCase.input,
        timeoutMs: 5000,
      });

      const normalizedActual = (execResult.stdout || '').trim();
      const normalizedExpected = (testCase.expectedOutput || '').trim();
      const passed = execResult.status === 'SUCCESS' && normalizedActual === normalizedExpected;

      if (passed) passedCount++;
      totalExecTime += execResult.executionTimeMs;

      testResultsToCreate.push({
        submissionId: submission.id,
        testCaseId: testCase.id,
        passed,
        actualOutput: normalizedActual,
        error: execResult.stderr || execResult.error,
        executionTime: execResult.executionTimeMs,
      });

      // HIDE hidden test input & expected output from student return object
      if (!testCase.isHidden) {
        sampleResultsForStudent.push({
          testCaseId: testCase.id,
          passed,
          actualOutput: normalizedActual,
          error: execResult.stderr || execResult.error,
          executionTimeMs: execResult.executionTimeMs,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          isHidden: false,
        });
      } else {
        sampleResultsForStudent.push({
          testCaseId: testCase.id,
          passed,
          actualOutput: passed ? 'Output matched expected hidden test' : 'Output mismatched',
          executionTimeMs: execResult.executionTimeMs,
          isHidden: true,
          // input & expectedOutput omitted completely for hidden tests!
        });
      }
    }

    const totalTests = problem.testCases.length;
    const score = Math.round((passedCount / totalTests) * 100 * 100) / 100;
    const isFullyPassed = passedCount === totalTests;

    // 2. Persist test results in transaction
    await prisma.$transaction([
      prisma.submissionTestResult.createMany({
        data: testResultsToCreate,
      }),
      prisma.submission.update({
        where: { id: submission.id },
        data: {
          status: 'COMPLETED',
          score,
          passedTests: passedCount,
          totalTests,
          executionTime: totalExecTime,
        },
      }),
    ]);

    // 3. Trigger AI Qualitative Feedback (Never fails grading if AI fails)
    let aiFeedbackData = null;
    try {
      const aiProvider = AIFactory.getProvider();
      const rawAiResponse = await aiProvider.generateCodeFeedback({
        problemTitle: problem.title,
        problemDescription: problem.description,
        sourceCode: req.code,
        language: req.language || problem.language,
        passed: isFullyPassed,
        score,
      });

      // Save AI feedback to database
      const savedAi = await prisma.aIFeedback.create({
        data: {
          submissionId: submission.id,
          summary: rawAiResponse.summary,
          strengths: rawAiResponse.strengths,
          improvements: rawAiResponse.improvements,
          timeComplexity: rawAiResponse.complexity.time,
          spaceComplexity: rawAiResponse.complexity.space,
        },
      });

      aiFeedbackData = {
        summary: savedAi.summary,
        strengths: (Array.isArray(savedAi.strengths) ? savedAi.strengths : typeof savedAi.strengths === 'string' ? JSON.parse(savedAi.strengths) : []) as string[],
        improvements: (Array.isArray(savedAi.improvements) ? savedAi.improvements : typeof savedAi.improvements === 'string' ? JSON.parse(savedAi.improvements) : []) as string[],
        complexity: {
          time: savedAi.timeComplexity,
          space: savedAi.spaceComplexity,
        },
      };
    } catch (aiErr: any) {
      console.warn(`AI Feedback generation error for submission ${submission.id}:`, aiErr?.message || aiErr);
    }

    return {
      submissionId: submission.id,
      status: 'COMPLETED',
      score,
      passedTests: passedCount,
      totalTests,
      executionTime: totalExecTime,
      sampleResults: sampleResultsForStudent,
      aiFeedback: aiFeedbackData,
    };
  }
}
