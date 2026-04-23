import type { MeetingSource } from '@meeting-notes/shared';

const source: MeetingSource = 'google-meet';

function notifyBackground(): void {
  chrome.runtime.sendMessage({
    type: 'MEETING_CONTEXT_DETECTED',
    payload: {
      source,
      url: window.location.href,
    },
  });
}

if (window.location.hostname === 'meet.google.com') {
  console.info('[meeting-notes] Google Meet placeholder active');
  notifyBackground();
}

