import {
  DoubtItem,
  Problem,
  RunResponse,
  SubmissionHistoryItem,
  SubmissionResult,
  TeacherReviewItem,
  User,
} from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class ApiService {
  private token: string | null = null;
  private doubtsPromise: Promise<{ doubts: DoubtItem[] }> | null = null;
  private doubtsCache: { doubts: DoubtItem[]; timestamp: number } | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
  }

  public setToken(token: string | null) {
    this.token = token;
    this.doubtsCache = null;
    this.doubtsPromise = null;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('token', token);
      } else {
        localStorage.removeItem('token');
      }
    }
  }

  public getToken(): string | null {
    if (!this.token && typeof window !== 'undefined') {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  private async fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(errorData.error || `Request failed with status ${response.status}`);
    }

    return response.json() as Promise<T>;
  }

  // Auth APIs
  public async login(email: string, password: string) {
    const data = await this.fetchApi<{ token: string; user: User }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data;
  }

  public async forgotPassword(email: string) {
    return this.fetchApi<{
      exists: boolean;
      message: string;
      user?: { name: string; role: string; email: string };
    }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  public async getMe(): Promise<{ user: User }> {
    return this.fetchApi<{ user: User }>('/api/auth/me');
  }

  public async getDemoUsers(): Promise<{ users: User[] }> {
    return this.fetchApi<{ users: User[] }>('/api/auth/demo-users');
  }

  // Health check API
  public async getHealth() {
    return this.fetchApi<{
      status: string;
      database: string;
      sandboxProvider: string;
      aiProvider: string;
    }>('/api/health');
  }

  // Problems APIs
  public async getProblems(): Promise<{ problems: Problem[] }> {
    return this.fetchApi<{ problems: Problem[] }>('/api/problems');
  }

  public async getProblem(id: string): Promise<{ problem: Problem }> {
    return this.fetchApi<{ problem: Problem }>(`/api/problems/${id}`);
  }

  public async runCode(problemId: string, code: string, language = 'javascript'): Promise<RunResponse> {
    return this.fetchApi<RunResponse>(`/api/problems/${problemId}/run`, {
      method: 'POST',
      body: JSON.stringify({ code, language }),
    });
  }

  public async submitCode(
    problemId: string,
    code: string,
    language = 'javascript'
  ): Promise<SubmissionResult> {
    return this.fetchApi<SubmissionResult>(`/api/problems/${problemId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ code, language }),
    });
  }

  // Submissions APIs
  public async getSubmissions(): Promise<{ submissions: SubmissionHistoryItem[] }> {
    return this.fetchApi<{ submissions: SubmissionHistoryItem[] }>('/api/submissions');
  }

  public async getSubmissionDetail(id: string) {
    return this.fetchApi<{ submission: any }>(`/api/submissions/${id}`);
  }

  // Doubts APIs
  public async createDoubt(data: { title: string; content: string; problemId?: string }) {
    this.doubtsCache = null;
    return this.fetchApi<{ message: string; doubt: any }>('/api/doubts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public async getDoubts(forceRefresh = false): Promise<{ doubts: DoubtItem[] }> {
    const now = Date.now();
    // Return cached result if fresh (< 3000ms) to coalesce simultaneous component loads
    if (!forceRefresh && this.doubtsCache && now - this.doubtsCache.timestamp < 3000) {
      return this.doubtsCache;
    }

    // Coalesce concurrent in-flight requests into a single network call
    if (!forceRefresh && this.doubtsPromise) {
      return this.doubtsPromise;
    }

    this.doubtsPromise = this.fetchApi<{ doubts: DoubtItem[] }>('/api/doubts')
      .then((res) => {
        this.doubtsCache = { doubts: res.doubts, timestamp: Date.now() };
        this.doubtsPromise = null;
        return res;
      })
      .catch((err) => {
        this.doubtsPromise = null;
        throw err;
      });

    return this.doubtsPromise;
  }

  public async getDoubt(id: string): Promise<{ doubt: DoubtItem }> {
    return this.fetchApi<{ doubt: DoubtItem }>(`/api/doubts/${id}`);
  }

  public async dismissNotification(id: string) {
    this.doubtsCache = null;
    return this.fetchApi<{ message: string }>(`/api/doubts/${id}/dismiss-notification`, {
      method: 'PATCH',
    });
  }

  // Teacher Review APIs
  public async getPendingReviews(): Promise<{ reviews: TeacherReviewItem[] }> {
    return this.fetchApi<{ reviews: TeacherReviewItem[] }>('/api/teacher/reviews');
  }

  public async editDraft(id: string, editedContent: string) {
    this.doubtsCache = null;
    this.doubtsPromise = null;
    return this.fetchApi<{ message: string; draft: TeacherReviewItem }>(`/api/teacher/reviews/${id}/edit`, {
      method: 'PATCH',
      body: JSON.stringify({ editedContent }),
    });
  }

  public async approveDraft(id: string, editedContent?: string) {
    this.doubtsCache = null;
    this.doubtsPromise = null;
    return this.fetchApi<{ message: string; draft: TeacherReviewItem }>(`/api/teacher/reviews/${id}/approve`, {
      method: 'POST',
      body: JSON.stringify({ editedContent }),
    });
  }

  public async rejectDraft(id: string) {
    this.doubtsCache = null;
    this.doubtsPromise = null;
    return this.fetchApi<{ message: string; draft: TeacherReviewItem }>(`/api/teacher/reviews/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ editedContent: '' }),
    });
  }
}

export const api = new ApiService();
