import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ThrottlerGuard } from '@nestjs/throttler';
import { SearchHistoryService } from './search-history.service';
import { SearchHistoryResponseDto } from './dto/search-history-response.dto';

@ApiTags('Search History')
@Controller('search-history')
@UseGuards(ThrottlerGuard)
export class SearchHistoryController {
  constructor(private readonly searchHistoryService: SearchHistoryService) {}

  @Get('recent')
  @ApiOperation({
    summary: 'Get recent searches',
    description: 'Retrieve the most recent repository searches',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of searches to return (default: 10)',
  })
  @ApiResponse({
    status: 200,
    description: 'Recent searches retrieved successfully',
    type: [SearchHistoryResponseDto],
  })
  async getRecentSearches(
    @Query('limit') limit?: number,
  ): Promise<SearchHistoryResponseDto[]> {
    const searches = await this.searchHistoryService.getRecentSearches(
      limit || 10,
    );
    return searches as SearchHistoryResponseDto[];
  }

  @Get('stats')
  @ApiOperation({
    summary: 'Get search statistics',
    description: 'Get statistics about searches',
  })
  @ApiResponse({
    status: 200,
    description: 'Statistics retrieved successfully',
  })
  async getStats() {
    const [total, mostSearched] = await Promise.all([
      this.searchHistoryService.getTotalSearches(),
      this.searchHistoryService.getMostSearched(5),
    ]);

    return {
      totalSearches: total,
      mostSearched,
    };
  }
}

