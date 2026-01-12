let gisLoaded = false;
let token: string | null = null;

declare global {
  interface Window {
    google?: any;
  }
}

export async function loadGoogleIdentityServices(): Promise<void> {
  if (gisLoaded) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google Identity Services'));
    document.head.appendChild(script);
  });
  gisLoaded = true;
}

export async function ensureDriveAccessToken(scopes: string[]): Promise<string> {
  await loadGoogleIdentityServices();
  if (token) return token;

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
  if (!clientId) {
    throw new Error('Missing VITE_GOOGLE_CLIENT_ID environment variable');
  }

  token = await new Promise<string>((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: scopes.join(' '),
      callback: (resp: any) => {
        if (resp && resp.access_token) {
          resolve(resp.access_token as string);
        } else {
          reject(new Error('No access token received'));
        }
      }
    });
    client.requestAccessToken();
  });
  return token;
}

export function revokeToken(): void {
  if (token && window.google?.accounts?.oauth2) {
    window.google.accounts.oauth2.revoke(token);
  }
  token = null;
}

export async function driveListFiles(
  accessToken: string,
  folderId: string,
  pageToken?: string
): Promise<import('../types/drive').DriveListResponse> {
  const params = new URLSearchParams({
    q: `'${folderId}' in parents and trashed = false`,
    spaces: 'drive',
    fields: 'nextPageToken, files(id, name, mimeType, modifiedTime, iconLink, thumbnailLink, size, webViewLink)',
    orderBy: 'name',
    pageSize: '1000'
  });
  if (pageToken) params.set('pageToken', pageToken);

  const resp = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  if (!resp.ok) {
    const text = await resp.text().catch(() => '');
    throw new Error(`Drive API error: ${resp.status} ${text}`);
  }
  return (await resp.json()) as import('../types/drive').DriveListResponse;
}

