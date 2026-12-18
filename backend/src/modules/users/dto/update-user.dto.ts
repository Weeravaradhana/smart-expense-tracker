import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsTimeZone,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'John doe' })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullName?: string;

  @ApiPropertyOptional({
    example: 'LKR',
    description: 'ISO 4217 3-letter currency code',
  })
  @IsOptional()
  @IsString()
  @Length(3, 3)
  currency: string;

  @ApiPropertyOptional({
    example: 'Asia/colombo',
    description: 'IANA timezone identifier',
  })
  @IsOptional()
  @IsTimeZone()
  timezone?: string;
}