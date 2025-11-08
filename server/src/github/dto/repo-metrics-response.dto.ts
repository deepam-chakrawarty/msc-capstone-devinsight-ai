import { ApiProperty } from '@nestjs/swagger';

export class RepoMetricsResponseDto {
  @ApiProperty({
    description: 'Repository name',
    example: 'react',
  })
  repo: string;

  @ApiProperty({
    description: 'Total number of closed pull requests',
    example: 89,
  })
  totalPRs: number;

  @ApiProperty({
    description: 'Number of merged pull requests',
    example: 75,
  })
  mergedPRs: number;

  @ApiProperty({
    description: 'Average time to merge a PR in days',
    example: '2.45',
  })
  avgMergeTimeDays: string;

  @ApiProperty({
    description: 'Total number of commits',
    example: 234,
  })
  commits: number;
}

