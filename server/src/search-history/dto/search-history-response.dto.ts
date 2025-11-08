import { ApiProperty } from '@nestjs/swagger';

export class SearchHistoryResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  _id: string;

  @ApiProperty({ example: 'facebook' })
  owner: string;

  @ApiProperty({ example: 'react' })
  repo: string;

  @ApiProperty({ example: '2025-11-04T10:30:00.000Z' })
  searchedAt: Date;

  @ApiProperty({ example: 100, required: false })
  totalPRs?: number;

  @ApiProperty({ example: 82, required: false })
  mergedPRs?: number;
}

