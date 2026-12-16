const DEVICE_ID_STORAGE_KEY = 'tqn_device_id';
let fallbackDeviceId: string | null = null;

function generateSafeDeviceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `dev_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `dev_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

export function getClientDeviceId(): string {
  try {
    const existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const created = generateSafeDeviceId();
    window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    if (!fallbackDeviceId) {
      fallbackDeviceId = generateSafeDeviceId();
    }
    return fallbackDeviceId;
  }
}
