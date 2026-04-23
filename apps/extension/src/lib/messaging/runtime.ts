export interface ExtensionRuntimeMessage<TPayload = undefined> {
  type: string;
  payload?: TPayload;
}

export async function sendRuntimeMessage<TResponse, TPayload = undefined>(
  message: ExtensionRuntimeMessage<TPayload>,
): Promise<TResponse> {
  return chrome.runtime.sendMessage(message) as Promise<TResponse>;
}

