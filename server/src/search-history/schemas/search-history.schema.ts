import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SearchHistoryDocument = SearchHistory & Document;

@Schema({ timestamps: true })
export class SearchHistory {
  @Prop({ required: true })
  owner: string;

  @Prop({ required: true })
  repo: string;

  @Prop({ default: Date.now })
  searchedAt: Date;

  @Prop()
  totalPRs?: number;

  @Prop()
  mergedPRs?: number;
}

export const SearchHistorySchema = SchemaFactory.createForClass(SearchHistory);

// Index for faster queries
SearchHistorySchema.index({ searchedAt: -1 });

