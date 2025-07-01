import FingerprintJS from '@fingerprintjs/fingerprintjs';

const DEVICE_ID_KEY = 'deviceId';

/**
 * Gets a persistent deviceId using FingerprintJS, stored in localStorage.
 * Returns a Promise<string> with the deviceId.
 */
export async function getDeviceId(): Promise<string> {
  // Check localStorage first
  if (typeof window !== 'undefined') {
    let deviceId = localStorage.getItem(DEVICE_ID_KEY);
    if (deviceId) return deviceId;

    // Generate with FingerprintJS
    const fp = await FingerprintJS.load();
    const result = await fp.get();
    deviceId = result.visitorId;
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
    return deviceId;
  }
  // SSR fallback
  return '';
} 