import type { MeetingSource } from '../types';

export const SUPPORTED_MEETING_SOURCES: MeetingSource[] = [
  'google-meet',
  'microsoft-teams',
  'unknown',
];

export const DEFAULT_API_BASE_URL = 'http://localhost:3000/api';

