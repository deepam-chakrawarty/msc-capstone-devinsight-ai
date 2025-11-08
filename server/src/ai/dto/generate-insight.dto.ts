import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GenerateInsightDto {
  @ApiProperty({
    description: 'The prompt to generate AI insights from',
    example:
      'Analyze the repository metrics and provide insights on team performance and areas for improvement.',
    minLength: 10,
    maxLength: 5000,
  })
  @IsNotEmpty({ message: 'Prompt is required' })
  @IsString({ message: 'Prompt must be a string' })
  @MinLength(10, { message: 'Prompt must be at least 10 characters long' })
  @MaxLength(5000, { message: 'Prompt must not exceed 5000 characters' })
  prompt: string;
}
