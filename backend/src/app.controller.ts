import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';
import type { HealthStatus } from './app.service.js';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Check API service health status' })
  @ApiResponse({
    status: 200,
    description: 'Service is healthy and operational.',
  })
  getHealth(): HealthStatus {
    return this.appService.getHealth();
  }
}
