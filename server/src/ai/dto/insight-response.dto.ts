import { ApiProperty } from '@nestjs/swagger';

export class InsightResponseDto {
  @ApiProperty({
    description: 'The AI-generated insight',
    example:
      'Based on the metrics, the team shows strong collaboration with an average merge time of 2.5 days. Consider implementing automated testing to reduce manual review time.',
    nullable: true,
  })
  insight: string | null;
}
