import type { AgentSettings, MeetingSummary, MeetingTranscriptChunk } from '../types';

export interface MeetingRecord {
  id: string;
  chunks: MeetingTranscriptChunk[];
  latestSummary?: MeetingSummary;
}

export interface SettingsRecord {
  agent: AgentSettings;
  apiKey?: string;
}

