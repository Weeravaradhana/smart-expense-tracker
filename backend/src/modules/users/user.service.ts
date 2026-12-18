import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CreateProfile,
  PublicUser,
  UserRecord,
} from './interfaces/user-record.interface.js';
import { DynamodbService } from '../../common/database/dynamodb.service.js';
import { DynamoKeyBuilder } from '../../common/database/dynamodb-key.builder.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UserService {
  constructor(private readonly dynamoDbService: DynamodbService) {}

  async createProfile(userProfile: CreateProfile): Promise<PublicUser> {
    const existing = await this.findById(userProfile.userId);
    if (existing) {
      throw new ConflictException(
        `User profile already exists for ID "${userProfile.userId}"`,
      );
    }

    const now = new Date().toISOString();
    const key = DynamoKeyBuilder.userProfile(userProfile.userId);

    const record: UserRecord = {
      ...key,
      entityType: 'USER',
      userId: userProfile.userId,
      fullName: userProfile.fullName,
      email: userProfile.email,
      currency: (userProfile.currency ?? 'LKR').toUpperCase(),
      timezone: userProfile.timezone ?? 'Asia/Colombo',
      createdAt: now,
      updatedAt: now,
    };

    await this.dynamoDbService.putItem(record);
    return this.toPublicUser(record);
  }

  async findById(userId: string): Promise<UserRecord | null> {
    const key = DynamoKeyBuilder.userProfile(userId);
    return this.dynamoDbService.getItem<UserRecord>(key.PK, key.SK);
  }

  async getPublicProfile(userId: string): Promise<PublicUser> {
    const user = await this.findById(userId);
    if (!user) {
      throw new NotFoundException('User profile not found');
    }
    return this.toPublicUser(user);
  }

  async updateProfile(userId: string, dto: UpdateUserDto) {
    const existing = await this.findById(userId);
    if (!existing) {
      throw new NotFoundException('User profile not found');
    }

    const updated: UserRecord = {
      ...existing,
      fullName:
        dto.fullName !== undefined ? dto.fullName.trim() : existing.fullName,
      currency:
        dto.currency !== undefined
          ? dto.currency.toUpperCase()
          : existing.currency,
      timezone: dto.timezone !== undefined ? dto.timezone : existing.timezone,
      updatedAt: new Date().toISOString(),
    };

    await this.dynamoDbService.putItem(updated);
    return this.toPublicUser(updated);
  }

  private toPublicUser(record: UserRecord): PublicUser {
    return {
      userId: record.userId,
      fullName: record.fullName,
      email: record.email,
      currency: record.currency,
      timezone: record.timezone,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}