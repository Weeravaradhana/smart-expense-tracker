import Joi from 'joi';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().port().default(3000),
  API_PREFIX: Joi.string().default('api/v1'),
  AWS_REGION: Joi.string().default('us-east-1'),
  DYNAMODB_TABLE_NAME: Joi.string().default('smart-expense-tracker-dev'),
  USE_IN_MEMORY_DB: Joi.string().default(true),
  S3_RECEIPTS_BUCKET: Joi.string().default('smart-expense-tracker-receipts-dev'),
});