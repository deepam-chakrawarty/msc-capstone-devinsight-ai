import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
  Inject,
} from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Octokit } from 'octokit';
import { RepoMetricsResponseDto } from './dto/repo-metrics-response.dto';
import { CACHE_TTL } from '../config/cache.config';
import { SearchHistoryService } from '../search-history/search-history.service';

@Injectable()
export class GithubService {
  private readonly logger = new Logger(GithubService.name);
  private octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private searchHistoryService: SearchHistoryService,
  ) {}

  async getRepoStats(
    owner: string,
    repo: string,
  ): Promise<RepoMetricsResponseDto> {
    // Check cache first (reduces GitHub API calls)
    const cacheKey = `github:${owner}/${repo}`;
    const cached = await this.cacheManager.get<RepoMetricsResponseDto>(
      cacheKey,
    );

    if (cached) {
      this.logger.log(`Cache hit for ${owner}/${repo}`);
      return cached;
    }

    this.logger.log(`Cache miss for ${owner}/${repo}, fetching from GitHub`);

    try {
      // Fetch PRs and commits in parallel
      const [prs, commits] = await Promise.all([
        this.octokit.rest.pulls.list({
          owner,
          repo,
          state: 'closed',
          per_page: 100,
        }),
        this.octokit.rest.repos.listCommits({
          owner,
          repo,
          per_page: 100,
        }),
      ]);

      // Filter merged PRs only (null-safe)
      const mergedPRs = prs.data.filter((p) => p.merged_at !== null);

      const avgMergeTime =
        mergedPRs.length > 0
          ? mergedPRs.reduce((sum, pr) => {
              const mergedAt = pr.merged_at
                ? new Date(pr.merged_at).getTime()
                : 0;
              const createdAt = pr.created_at
                ? new Date(pr.created_at).getTime()
                : 0;
              return sum + (mergedAt - createdAt);
            }, 0) /
            mergedPRs.length /
            (1000 * 60 * 60 * 24)
          : 0;

      const result: RepoMetricsResponseDto = {
        repo,
        totalPRs: prs.data.length,
        mergedPRs: mergedPRs.length,
        avgMergeTimeDays: avgMergeTime.toFixed(2),
        commits: commits.data.length,
      };

      // Cache the result (5 minutes - GitHub data doesn't change frequently)
      await this.cacheManager.set(cacheKey, result, CACHE_TTL.GITHUB_METRICS);
      this.logger.log(`Cached metrics for ${owner}/${repo}`);

      // Save to search history (non-blocking)
      this.searchHistoryService
        .saveSearch(owner, repo, prs.data.length, mergedPRs.length)
        .catch((err) =>
          this.logger.warn(`Failed to save search history: ${err.message}`),
        );

      return result;
    } catch (error) {
      this.logger.error('GitHub API error:', error);

      // Handle specific GitHub errors
      if (error?.status === 404) {
        throw new NotFoundException(
          `Repository ${owner}/${repo} not found or not accessible`,
        );
      }

      if (error?.status === 401) {
        throw new InternalServerErrorException('GitHub authentication failed');
      }

      if (error?.status === 403) {
        throw new InternalServerErrorException('GitHub rate limit exceeded');
      }

      throw new InternalServerErrorException(
        `Failed to fetch repository stats: ${error?.message || 'Unknown error'}`,
      );
    }
  }
}
