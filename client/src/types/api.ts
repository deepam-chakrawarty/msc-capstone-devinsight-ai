export interface RepoMetrics {
  repo: string;
  totalPRs: number;
  mergedPRs: number;
  avgMergeTimeDays: string;
  commits: number;
}

export interface GenerateInsightRequest {
  prompt: string;
}

export interface InsightResponse {
  insight: string | null;
}

export interface ApiError {
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
  message: string;
  errors?: any[];
}

export interface SearchHistory {
  _id: string;
  owner: string;
  repo: string;
  searchedAt: string;
  totalPRs?: number;
  mergedPRs?: number;
}

