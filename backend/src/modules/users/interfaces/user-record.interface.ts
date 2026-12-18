import { DynamoRecord } from '../../../common/database/dynamodb.service.js';

export interface UserRecord extends DynamoRecord {
  userId: string;
  fullName: string;
  email: string;
  currency: string;
  timezone: string;
}

export interface PublicUser {
  userId: string;
  fullName: string;
  email: string;
  currency: string;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfile{
  userId: string;
  fullName: string;
  email: string;
  currency?: string;
  timezone?: string;
}