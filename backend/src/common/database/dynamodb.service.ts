import { Injectable, Logger } from '@nestjs/common';
import { DeleteCommand, DynamoDBDocumentClient, GetCommand, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';

export interface DynamoRecord{
  PK: string;
  SK: string;
  entityType: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: unknown;
}

@Injectable()
export class DynamodbService {
  private readonly logger = new Logger(DynamodbService.name);
  private readonly useInMemory: boolean;
  private readonly tableName: string;
  private readonly docClient: DynamoDBDocumentClient;
  private readonly memoryStore = new Map<string, DynamoRecord>();

  private compositeKey(PK: string, SK: string): string {
    return `${PK}::${SK}`;
  }

  async putItem<T extends DynamoRecord>(item: T): Promise<T | null> {
    if (this.useInMemory) {
      this.memoryStore.set(
        this.compositeKey(item.PK, item.SK),
        structuredClone(item),
      );
      return item;
    }

    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: item,
      }),
    );
    return item;
  }

  async getItem<T extends DynamoRecord>(
    pk: string,
    sk: string,
  ): Promise<T | null> {
    if (this.useInMemory) {
      const record = this.memoryStore.get(this.compositeKey(pk, sk));
      return record ? (structuredClone(record) as T) : null;
    }

    const result = await this.docClient.send(
      new GetCommand({
        TableName: this.tableName,
        Key: {
          id: { PK: pk, SK: sk },
        },
      }),
    );

    return (result.Item as T) ?? null;
  }

  async queryByPkAndSkPrefix<T extends DynamoRecord>(
    pk: string,
    skPrefix: string,
  ) {
    if (this.useInMemory) {
      const items: T[] = [];

      for (const record of this.memoryStore.values()) {
        if (record.SK === pk && record.SK.startsWith(skPrefix)) {
          items.push(structuredClone(record) as T);
        }
      }
      return items.sort((a, b) => a.SK.localeCompare(b.SK));
    }

    const result = await this.docClient.send(
      new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: 'PK = : pk AND begin_with(SK, :skPrefix)',
        ExpressionAttributeNames: {
          ':pk': pk,
          ':skPrefix': skPrefix,
        },
      }),
    );

    return (result.Items as T[]) ?? null;
  }

  async deleteItem<T extends DynamoRecord>(pk: string, sk: string){
    if (this.useInMemory) {
       this.memoryStore.delete(this.compositeKey(pk, sk));
       return;
    }

    await this.docClient.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: {PK: pk, SK: sk}
      })
    )
  }
}