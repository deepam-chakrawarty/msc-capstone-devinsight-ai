import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  Logger,
  Inject,
} from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import OpenAI from 'openai';
import { CACHE_TTL } from '../config/cache.config';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI;

  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {
    this.openai = new OpenAI({
      apiKey: process.env.AZURE_OPENAI_API_KEY,
      baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_DEPLOYMENT_NAME}`,
      defaultHeaders: {
        'api-key': process.env.AZURE_OPENAI_API_KEY,
      },
      defaultQuery: {
        'api-version': '2024-08-01-preview', // ✅ use latest available version
      },
    });
  }

  async generateInsight(prompt: string): Promise<string | null> {
    if (!prompt || typeof prompt !== 'string') {
      throw new BadRequestException(
        'Invalid prompt: expected a non-empty string',
      );
    }

    // Check cache first (AI insights are expensive - cost & time savings)
    const cacheKey = `ai:insight:${this.hashPrompt(prompt)}`;
    const cached = await this.cacheManager.get<string>(cacheKey);

    if (cached) {
      this.logger.log('Cache hit for AI insight');
      return cached;
    }

    this.logger.log('Cache miss for AI insight, generating with OpenAI');

    try {
      const response = await this.openai.chat.completions.create({
        model: process.env.AZURE_DEPLOYMENT_NAME!, // Azure deployment name, not model id
        messages: [{ role: 'user', content: prompt }],
      });

      const insight = response.choices[0].message.content;

      // Cache the insight (1 hour - AI responses are expensive)
      if (insight) {
        await this.cacheManager.set(cacheKey, insight, CACHE_TTL.AI_INSIGHTS);
        this.logger.log('Cached AI insight');
      }

      return insight;
    } catch (error) {
      this.logger.error('Azure OpenAI error:', error);

      // Handle specific OpenAI errors
      if (error?.status === 401) {
        throw new InternalServerErrorException(
          'Azure OpenAI authentication failed',
        );
      }

      if (error?.status === 429) {
        throw new InternalServerErrorException(
          'Azure OpenAI rate limit exceeded',
        );
      }

      throw new InternalServerErrorException(
        `Failed to generate insight: ${error?.message || 'Unknown error'}`,
      );
    }
  }

  /**
   * Create a hash of the prompt for cache key
   * (simple hash for demonstration - in production, use crypto.createHash)
   */
  private hashPrompt(prompt: string): string {
    // Simple hash - normalize and truncate for cache key
    return Buffer.from(prompt.toLowerCase().trim())
      .toString('base64')
      .substring(0, 50);
  }
}
