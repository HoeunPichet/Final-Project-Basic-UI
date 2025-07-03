import FingerprintJS from '@fingerprintjs/fingerprintjs';
const DEVICE_ID_KEY = 'deviceId';

export async function getDeviceId(): Promise<string> {
  if (typeof window !== 'undefined') {
    let deviceId = localStorage.getItem(DEVICE_ID_KEY);
    if (deviceId) return deviceId;

    const fp = await FingerprintJS.load();
    const result = await fp.get();
    deviceId = result.visitorId;
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
    return deviceId;
  }
  return '';
}