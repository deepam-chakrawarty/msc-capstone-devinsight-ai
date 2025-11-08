import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  SearchHistory,
  SearchHistoryDocument,
} from './schemas/search-history.schema';

@Injectable()
export class SearchHistoryService {
  private readonly logger = new Logger(SearchHistoryService.name);

  constructor(
    @InjectModel(SearchHistory.name)
    private searchHistoryModel: Model<SearchHistoryDocument>,
  ) {}

  /**
   * Save a search to history
   */
  async saveSearch(
    owner: string,
    repo: string,
    totalPRs?: number,
    mergedPRs?: number,
  ): Promise<SearchHistory | null> {
    try {
      const search = new this.searchHistoryModel({
        owner,
        repo,
        totalPRs,
        mergedPRs,
        searchedAt: new Date(),
      });

      const saved = await search.save();
      this.logger.log(`Saved search: ${owner}/${repo}`);
      return saved;
    } catch (error) {
      this.logger.error(`Failed to save search: ${error.message}`);
      // Don't throw - search history is not critical
      return null;
    }
  }

  /**
   * Get recent searches (last 10)
   */
  async getRecentSearches(limit: number = 10): Promise<SearchHistory[]> {
    try {
      const searches = await this.searchHistoryModel
        .find()
        .sort({ searchedAt: -1 })
        .limit(limit)
        .exec();

      this.logger.log(`Retrieved ${searches.length} recent searches`);
      return searches;
    } catch (error) {
      this.logger.error(`Failed to get recent searches: ${error.message}`);
      return [];
    }
  }

  /**
   * Get total number of searches
   */
  async getTotalSearches(): Promise<number> {
    try {
      return await this.searchHistoryModel.countDocuments().exec();
    } catch (error) {
      this.logger.error(`Failed to count searches: ${error.message}`);
      return 0;
    }
  }

  /**
   * Get most searched repositories
   */
  async getMostSearched(limit: number = 5): Promise<any[]> {
    try {
      const results = await this.searchHistoryModel.aggregate([
        {
          $group: {
            _id: { owner: '$owner', repo: '$repo' },
            count: { $sum: 1 },
            lastSearched: { $max: '$searchedAt' },
          },
        },
        { $sort: { count: -1 } },
        { $limit: limit },
        {
          $project: {
            _id: 0,
            owner: '$_id.owner',
            repo: '$_id.repo',
            count: 1,
            lastSearched: 1,
          },
        },
      ]);

      this.logger.log(`Retrieved ${results.length} most searched repos`);
      return results;
    } catch (error) {
      this.logger.error(`Failed to get most searched: ${error.message}`);
      return [];
    }
  }
}

