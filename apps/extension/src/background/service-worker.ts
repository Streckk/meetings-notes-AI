import type { MeetingSource } from '@meeting-notes/shared';

type RuntimeMessage =
  | { type: 'PING' }
  | { type: 'MEETING_CONTEXT_DETECTED'; payload: { source: MeetingSource; url: string } };

chrome.runtime.onInstalled.addListener(() => {
  console.info('[meeting-notes] extension installed');
});

chrome.runtime.onMessage.addListener((message: RuntimeMessage, _sender, sendResponse) => {
  if (message.type === 'PING') {
    sendResponse({ ok: true, source: 'service-worker' });
    return true;
  }

  if (message.type === 'MEETING_CONTEXT_DETECTED') {
    console.info('[meeting-notes] meeting context detected', message.payload);
    sendResponse({ ok: true });
    return true;
  }

  sendResponse({ ok: false });
  return false;
});

