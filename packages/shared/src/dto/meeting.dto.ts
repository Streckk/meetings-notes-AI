import type { MeetingSource } from '../types';

export interface CreateMeetingSessionDto {
  externalId: string;
  source: MeetingSource;
  title?: string;
}

export interface CreateMeetingSummaryDto {
  meetingId: string;
  transcript: string;
}

