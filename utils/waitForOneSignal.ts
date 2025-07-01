export async function waitForOneSignal(timeout = 10000): Promise<typeof window.OneSignal> {
  const start = Date.now();
  while (typeof window !== 'undefined' && !window.OneSignal) {
    if (Date.now() - start > timeout) throw new Error('OneSignal SDK not loaded in time');
    await new Promise(res => setTimeout(res, 100));
  }
  return window.OneSignal;
} 