import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import { GitBranch, GitPullRequest, GitCommit, Clock, Loader2, AlertCircle, History } from 'lucide-react';
import type { RepoMetrics, SearchHistory } from '../types/api';
import { DEFAULT_REPO } from '../config';

export function GitHubMetrics() {
  const [owner, setOwner] = useState(DEFAULT_REPO.owner);
  const [repo, setRepo] = useState(DEFAULT_REPO.repo);
  const [searchOwner, setSearchOwner] = useState(DEFAULT_REPO.owner);
  const [searchRepo, setSearchRepo] = useState(DEFAULT_REPO.repo);

  const { data, isLoading, error } = useQuery<RepoMetrics>({
    queryKey: ['repo-metrics', searchOwner, searchRepo],
    queryFn: () => apiClient.getRepoMetrics(searchOwner, searchRepo),
    enabled: !!searchOwner && !!searchRepo,
  });

  const { data: recentSearches } = useQuery<SearchHistory[]>({
    queryKey: ['recent-searches'],
    queryFn: () => apiClient.getRecentSearches(10),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOwner(owner);
    setSearchRepo(repo);
  };

  const handleHistoryClick = (historyItem: SearchHistory) => {
    setOwner(historyItem.owner);
    setRepo(historyItem.repo);
    setSearchOwner(historyItem.owner);
    setSearchRepo(historyItem.repo);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          GitHub Repository Metrics
        </h2>
        <p className="text-gray-600">
          Analyze pull requests, commits, and merge times for any public GitHub repository
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="owner" className="block text-sm font-medium text-gray-700 mb-2">
              Repository Owner
            </label>
            <input
              type="text"
              id="owner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="e.g., facebook"
              className="input"
              required
            />
          </div>
          <div>
            <label htmlFor="repo" className="block text-sm font-medium text-gray-700 mb-2">
              Repository Name
            </label>
            <input
              type="text"
              id="repo"
              value={repo}
              onChange={(e) => setRepo(e.target.value)}
              placeholder="e.g., react"
              className="input"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="btn-primary mt-4 w-full md:w-auto"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="inline w-4 h-4 mr-2 animate-spin" />
              Fetching...
            </>
          ) : (
            'Analyze Repository'
          )}
        </button>
      </form>

      {recentSearches && recentSearches.length > 0 && (
        <div className="card bg-gray-50 border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
            <History className="w-4 h-4 mr-2" />
            Recent Searches
          </h3>
          <div className="space-y-2">
            {recentSearches.slice(0, 5).map((search) => (
              <button
                key={search._id}
                onClick={() => handleHistoryClick(search)}
                className="block w-full text-left p-3 bg-white rounded-lg hover:bg-primary-50 transition-colors border border-gray-200 hover:border-primary-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <GitBranch className="w-4 h-4 text-gray-500 mr-2" />
                    <span className="font-mono text-sm text-gray-900">
                      {search.owner}/{search.repo}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(search.searchedAt).toLocaleString()}
                  </div>
                </div>
                {search.totalPRs !== undefined && (
                  <div className="mt-1 text-xs text-gray-600 ml-6">
                    {search.totalPRs} PRs · {search.mergedPRs} merged
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="card border-red-200 bg-red-50">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900">Error</h3>
              <p className="text-red-700 text-sm mt-1">
                {(error as Error).message || 'Failed to fetch repository metrics'}
              </p>
            </div>
          </div>
        </div>
      )}

      {data && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Results for {searchOwner}/{data.repo}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              icon={<GitPullRequest className="w-6 h-6 text-blue-600" />}
              label="Total PRs"
              value={data.totalPRs}
              bgColor="bg-blue-50"
            />
            <MetricCard
              icon={<GitBranch className="w-6 h-6 text-green-600" />}
              label="Merged PRs"
              value={data.mergedPRs}
              bgColor="bg-green-50"
            />
            <MetricCard
              icon={<Clock className="w-6 h-6 text-purple-600" />}
              label="Avg Merge Time"
              value={`${data.avgMergeTimeDays} days`}
              bgColor="bg-purple-50"
            />
            <MetricCard
              icon={<GitCommit className="w-6 h-6 text-orange-600" />}
              label="Total Commits"
              value={data.commits}
              bgColor="bg-orange-50"
            />
          </div>

          <div className="card">
            <h4 className="font-semibold text-gray-900 mb-3">Insights</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>
                • <strong>PR Merge Rate:</strong>{' '}
                {data.totalPRs > 0
                  ? `${((data.mergedPRs / data.totalPRs) * 100).toFixed(1)}%`
                  : 'N/A'}{' '}
                of pull requests were merged
              </p>
              <p>
                • <strong>Average Merge Time:</strong> {data.avgMergeTimeDays} days
                {parseFloat(data.avgMergeTimeDays) < 3 && ' (Fast! 🚀)'}
                {parseFloat(data.avgMergeTimeDays) >= 3 && parseFloat(data.avgMergeTimeDays) < 7 && ' (Good pace)'}
                {parseFloat(data.avgMergeTimeDays) >= 7 && ' (Could be improved)'}
              </p>
              <p>
                • <strong>Activity Level:</strong>{' '}
                {data.commits > 100 ? 'Very Active' : data.commits > 50 ? 'Active' : 'Moderate'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  bgColor: string;
}

function MetricCard({ icon, label, value, bgColor }: MetricCardProps) {
  return (
    <div className={`card ${bgColor}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className="p-2 bg-white rounded-lg">{icon}</div>
      </div>
    </div>
  );
}

