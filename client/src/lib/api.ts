import type { RepoMetrics, InsightResponse, SearchHistory } from '../types/api'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

class ApiClient {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'An error occurred')
    }

    return response.json()
  }

  async getRepoMetrics(owner: string, repo: string): Promise<RepoMetrics> {
    return this.request<RepoMetrics>(
      `/github/metrics?owner=${encodeURIComponent(
        owner
      )}&repo=${encodeURIComponent(repo)}`
    )
  }

  async generateInsight(prompt: string): Promise<InsightResponse> {
    return this.request<InsightResponse>('/ai/summary', {
      method: 'POST',
      body: JSON.stringify({ prompt }),
    })
  }

  async getRecentSearches(limit: number = 10): Promise<SearchHistory[]> {
    return this.request<SearchHistory[]>(
      `/search-history/recent?limit=${limit}`
    )
  }
}

export const apiClient = new ApiClient()
