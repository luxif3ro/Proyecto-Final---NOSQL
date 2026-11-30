// src/database/database.module.ts
import { Global, Module, OnModuleDestroy } from '@nestjs/common';
import { Db, MongoClient } from 'mongodb';

export const MONGO_DB = 'MONGO_DB';

@Global()
@Module({
  providers: [
    {
      provide: MONGO_DB,
      useFactory: async (): Promise<Db> => {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/pos_db';
        const dbName = process.env.DB_NAME || 'pos_db';
        const client = new MongoClient(uri);
        await client.connect();
        return client.db(dbName);
      },
    },
  ],
  exports: [MONGO_DB],
})
export class DatabaseModule implements OnModuleDestroy {
  onModuleDestroy() {
    // Opcional: guardar referencia del client si necesitas cerrarlo al apagar
  }
}