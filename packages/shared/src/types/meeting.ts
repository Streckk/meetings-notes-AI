export type MeetingSource = 'google-meet' | 'microsoft-teams' | 'unknown';

export interface MeetingTranscriptChunk {
  id: string;
  source: MeetingSource;
  speaker?: string;
  text: string;
  timestampMs: number;
  createdAt: string;
}

export interface MeetingActionItem {
  id: string;
  title: string;
  owner?: string;
  dueDate?: string;
  completed: boolean;
}

export interface MeetingSummary {
  id: string;
  meetingId: string;
  headline: string;
  overview: string;
  keyPoints: string[];
  actionItems: MeetingActionItem[];
  generatedAt: string;
}

