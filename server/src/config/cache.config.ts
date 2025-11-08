import { CacheModuleOptions } from '@nestjs/cache-manager';

export const cacheConfig: CacheModuleOptions = {
  ttl: 300000, // 5 minutes default (in milliseconds)
  max: 100, // Maximum number of items in cache
  isGlobal: true, // Make cache available globally
};

// Cache TTL constants (in seconds for service-level control)
export const CACHE_TTL = {
  GITHUB_METRICS: 300, // 5 minutes - GitHub data doesn't change frequently
  AI_INSIGHTS: 3600, // 1 hour - AI insights are expensive, cache longer
  SHORT: 60, // 1 minute - For frequently changing data
  LONG: 86400, // 24 hours - For rarely changing data
};

