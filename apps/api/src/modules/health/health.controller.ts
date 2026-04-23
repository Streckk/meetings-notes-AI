import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealth(): { service: string; status: 'ok'; timestamp: string } {
    return {
      service: 'meeting-notes-api',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}

