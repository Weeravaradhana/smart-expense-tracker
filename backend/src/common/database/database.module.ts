import { Global, Module } from '@nestjs/common';
import { DynamodbService } from './dynamodb.service.js';

@Global()
@Module({
  providers: [DynamodbService],
  exports: [DynamodbService],
})
export class DatabaseModule {}