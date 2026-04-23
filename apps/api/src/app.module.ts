import { Module } from '@nestjs/common';

import { AgentsModule } from './modules/agents/agents.module';
import { HealthModule } from './modules/health/health.module';
import { MeetingsModule } from './modules/meetings/meetings.module';
import { NotesModule } from './modules/notes/notes.module';
import { ProvidersModule } from './modules/providers/providers.module';

@Module({
  imports: [HealthModule, MeetingsModule, NotesModule, AgentsModule, ProvidersModule],
})
export class AppModule {}

