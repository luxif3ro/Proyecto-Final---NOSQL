// src/database/counter.service.ts
import { Inject, Injectable } from '@nestjs/common';
import { Db } from 'mongodb';
import { MONGO_DB } from './database.module.js';

@Injectable()
export class CounterService {
  constructor(@Inject(MONGO_DB) private readonly db: Db) {}

  async getNextSequence(counterId: string): Promise<number> {
    const result = await this.db.collection('counters').findOneAndUpdate(
      { _id: counterId } as any,
      { $inc: { seq: 1 } },
      { returnDocument: 'after', upsert: true },
    );

    return result?.seq ?? 1;
  }
}