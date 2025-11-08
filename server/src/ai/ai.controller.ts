import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AiService } from './ai.service';
import { GenerateInsightDto } from './dto/generate-insight.dto';
import { InsightResponseDto } from './dto/insight-response.dto';

@ApiTags('AI')
@Controller('ai')
@UseGuards(ThrottlerGuard) // Rate limiting for expensive AI operations
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('summary')
  @ApiOperation({
    summary: 'Generate AI insights',
    description:
      'Generate insights using Azure OpenAI based on the provided prompt',
  })
  @ApiResponse({
    status: 201,
    description: 'Insight generated successfully',
    type: InsightResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid prompt or validation error',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error or Azure OpenAI service error',
  })
  async summarize(
    @Body() generateInsightDto: GenerateInsightDto,
  ): Promise<InsightResponseDto> {
    const insight = await this.aiService.generateInsight(
      generateInsightDto.prompt,
    );
    return { insight };
  }
}
