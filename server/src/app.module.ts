import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { MongooseModule } from '@nestjs/mongoose';
import { CacheModule } from '@nestjs/cache-manager';
import { ThrottlerModule } from '@nestjs/throttler';
import { GithubModule } from './github/github.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AiModule } from './ai/ai.module';
import { SearchHistoryModule } from './search-history/search-history.module';
import { validate } from './config/env.validation';
import { cacheConfig } from './config/cache.config';
// import { MetricsModule } from './metrics/metrics.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate, // Validate environment variables on startup
    }),
    ScheduleModule.forRoot(),
    // Caching for performance optimization (GitHub API & AI responses)
    CacheModule.register(cacheConfig),
    // Rate limiting for production resilience
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // Time window: 60 seconds
        limit: 10, // Max requests per window per IP
      },
    ]),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/sprint-metrics',
    ),
    GithubModule,
    AiModule,
    SearchHistoryModule,
    // MetricsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
