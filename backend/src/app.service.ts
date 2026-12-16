import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface HealthStatus {
  status: string;
  service: string;
  environment: string;
  timestamp: string;
  uptimeSecond: number;
}

@Injectable()
export class AppService {

  constructor(private readonly configService: ConfigService) {
  }

  getHealth(): HealthStatus {
     return {
       status: 'UP',
       service: 'smart-expense-tracker-api',
       environment: this.configService.get<string>('NODE_ENV', 'development'),
       timestamp: new Date().toISOString(),
       uptimeSecond: Math.floor(process.uptime()),
     };
  }

}
