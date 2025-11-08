import { plainToInstance } from 'class-transformer';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  validateSync,
} from 'class-validator';

class EnvironmentVariables {
  @IsString()
  @IsNotEmpty()
  AZURE_OPENAI_API_KEY: string;

  @IsString()
  @IsNotEmpty()
  AZURE_OPENAI_ENDPOINT: string;

  @IsString()
  @IsNotEmpty()
  AZURE_DEPLOYMENT_NAME: string;

  @IsString()
  @IsNotEmpty()
  GITHUB_TOKEN: string;

  @IsString()
  @IsOptional()
  MONGODB_URI?: string;

  @IsNumber()
  @IsOptional()
  PORT?: number;
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const errorMessages = errors
      .map((error) => {
        return Object.values(error.constraints || {}).join(', ');
      })
      .join('; ');

    throw new Error(`Environment validation failed: ${errorMessages}`);
  }

  return validatedConfig;
}

