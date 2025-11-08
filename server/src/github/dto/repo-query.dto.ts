import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RepoQueryDto {
  @ApiProperty({
    description: 'GitHub repository owner (username or organization)',
    example: 'facebook',
  })
  @IsNotEmpty({ message: 'Owner is required' })
  @IsString({ message: 'Owner must be a string' })
  @Matches(/^[a-zA-Z0-9-]+$/, {
    message: 'Owner must contain only alphanumeric characters and hyphens',
  })
  owner: string;

  @ApiProperty({
    description: 'GitHub repository name',
    example: 'react',
  })
  @IsNotEmpty({ message: 'Repository name is required' })
  @IsString({ message: 'Repository must be a string' })
  @Matches(/^[a-zA-Z0-9-_.]+$/, {
    message:
      'Repository name must contain only alphanumeric characters, hyphens, underscores, and dots',
  })
  repo: string;
}

