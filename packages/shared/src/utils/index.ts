import { SUPPORTED_MEETING_SOURCES } from '../constants';
import type { MeetingSource, MeetingSummary } from '../types';

export function isSupportedMeetingSource(value: string): value is MeetingSource {
  return SUPPORTED_MEETING_SOURCES.includes(value as MeetingSource);
}

export function createPlaceholderSummary(meetingId: string): MeetingSummary {
  return {
    id: `summary-${meetingId}`,
    meetingId,
    headline: 'Summary pending',
    overview: 'This summary will be generated after transcript processing is connected.',
    keyPoints: ['Shared contracts are in place for future summarization.'],
    actionItems: [],
    generatedAt: new Date().toISOString(),
  };
}
