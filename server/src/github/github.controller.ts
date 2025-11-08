import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { GithubService } from './github.service';
import { RepoQueryDto } from './dto/repo-query.dto';
import { RepoMetricsResponseDto } from './dto/repo-metrics-response.dto';

@ApiTags('GitHub')
@Controller('github')
@UseGuards(ThrottlerGuard) // Rate limiting for production resilience
export class GithubController {
  constructor(private readonly githubService: GithubService) {}

  @Get('metrics')
  @ApiOperation({
    summary: 'Get repository metrics',
    description: 'Fetch GitHub repository metrics including PRs, commits, and merge times',
  })
  @ApiResponse({
    status: 200,
    description: 'Repository metrics retrieved successfully',
    type: RepoMetricsResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid owner or repository name',
  })
  @ApiResponse({
    status: 404,
    description: 'Repository not found or not accessible',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error or GitHub API error',
  })
  async getRepoMetrics(
    @Query() repoQueryDto: RepoQueryDto,
  ): Promise<RepoMetricsResponseDto> {
    return this.githubService.getRepoStats(
      repoQueryDto.owner,
      repoQueryDto.repo,
    );
  }
}
