export function isChromeExtensionEnvironment(): boolean {
  return typeof chrome !== 'undefined' && typeof chrome.runtime?.id === 'string';
}

export function getExtensionId(): string | null {
  return isChromeExtensionEnvironment() ? chrome.runtime.id : null;
}

