const UTM_STORAGE_KEY = 'signal_orange_utm';
const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_adset'];

export interface UTMData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  utm_adset?: string;
  landing_page?: string;
  timestamp?: string;
}

export function captureUTMParams(): void {
  if (typeof window === 'undefined') return;
  
  const urlParams = new URLSearchParams(window.location.search);
  const utmData: UTMData = {};
  let hasUTM = false;
  
  UTM_PARAMS.forEach(param => {
    const value = urlParams.get(param);
    if (value) {
      utmData[param as keyof UTMData] = value;
      hasUTM = true;
    }
  });
  
  if (hasUTM) {
    utmData.landing_page = window.location.pathname;
    utmData.timestamp = new Date().toISOString();
    
    try {
      localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utmData));
      document.cookie = `${UTM_STORAGE_KEY}=${encodeURIComponent(JSON.stringify(utmData))}; path=/; max-age=2592000; SameSite=Lax`;
    } catch (e) {
      console.warn('Could not save UTM data:', e);
    }
  }
}

export function getStoredUTMParams(): UTMData | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const stored = localStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Could not read UTM data:', e);
  }
  
  return null;
}

export function appendUTMToUrl(url: string): string {
  const utmData = getStoredUTMParams();
  if (!utmData) return url;
  
  const urlObj = new URL(url, window.location.origin);
  
  UTM_PARAMS.forEach(param => {
    const value = utmData[param as keyof UTMData];
    if (value && typeof value === 'string') {
      urlObj.searchParams.set(param, value);
    }
  });
  
  return urlObj.toString();
}

export function clearUTMParams(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(UTM_STORAGE_KEY);
    document.cookie = `${UTM_STORAGE_KEY}=; path=/; max-age=0`;
  } catch (e) {
    console.warn('Could not clear UTM data:', e);
  }
}
