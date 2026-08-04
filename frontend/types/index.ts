export type UserRole = 'STUDENT' | 'TEACHER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export type ProblemDifficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface Problem {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: ProblemDifficulty;
  starterCode: string;
  language: string;
  testCases?: TestCase[];
  _count?: {
    testCases: number;
    submissions: number;
  };
}

export interface SampleTestResult {
  testCaseId: string;
  passed: boolean;
  actualOutput?: string;
  expectedOutput?: string;
  input?: string;
  error?: string;
  executionTimeMs: number;
  isHidden: boolean;
}

export interface RunResponse {
  totalTests: number;
  passedTests: number;
  results: SampleTestResult[];
}

export interface AIFeedback {
  summary: string;
  strengths: string[];
  improvements: string[];
  complexity: {
    time: string;
    space: string;
  };
}

export interface SubmissionResult {
  submissionId: string;
  status: string;
  score: number;
  passedTests: number;
  totalTests: number;
  executionTime: number;
  sampleResults: SampleTestResult[];
  aiFeedback?: AIFeedback | null;
}

export interface SubmissionHistoryItem {
  id: string;
  code: string;
  language: string;
  status: string;
  score: number;
  passedTests: number;
  totalTests: number;
  executionTime?: number;
  createdAt: string;
  problem: {
    id: string;
    title: string;
    slug: string;
    difficulty: ProblemDifficulty;
  };
  aiFeedback?: {
    summary: string;
  } | null;
}

export type DoubtStatus = 'SUBMITTED' | 'SEEN_BY_TEACHER' | 'UNDER_REVIEW' | 'RESOLVED';

export interface DoubtItem {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  seenAt?: string | null;
  studentDismissedAt?: string | null;
  doubtStatus: DoubtStatus;
  status: 'APPROVED' | 'PENDING_REVIEW';
  answer?: string | null;
  teacherName?: string | null;
  reviewedAt?: string | null;
  student: {
    id: string;
    name: string;
  };
  problem?: {
    id: string;
    title: string;
    slug: string;
  } | null;
}

export interface TeacherReviewItem {
  id: string;
  doubtId: string;
  generatedContent: string;
  editedContent?: string | null;
  status: 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  doubt: {
    id: string;
    title: string;
    content: string;
    status?: DoubtStatus;
    seenAt?: string | null;
    student: {
      id: string;
      name: string;
      email: string;
    };
    problem?: {
      id: string;
      title: string;
      description: string;
    } | null;
  };
}
