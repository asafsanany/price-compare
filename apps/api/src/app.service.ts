import { Injectable } from '@nestjs/common';
import type { HealthResponse } from '@price-compare/shared';

@Injectable()
export class AppService {
  getHealth(): HealthResponse {
    return {
      status: 'ok',
      service: 'price-compare-api',
      timestamp: new Date().toISOString(),
    };
  }
}
