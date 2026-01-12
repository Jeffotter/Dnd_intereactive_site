import React from 'react';
import { ensureDriveAccessToken, driveListFiles, revokeToken } from '../lib/google';
import type { DriveFile } from '../types/drive';

type Props = {
  folderId: string;
};

type State = {
  loading: boolean;
  error?: string;
  files: DriveFile[];
  isAuthed: boolean;
  filter: 'all' | 'docs' | 'pdf' | 'images' | 'audio' | 'video';
};

const scopes = ['https://www.googleapis.com/auth/drive.readonly'];

function classify(file: DriveFile): 'docs' | 'pdf' | 'images' | 'audio' | 'video' | 'other' {
  const mt = file.mimeType || '';
  if (mt === 'application/pdf') return 'pdf';
  if (mt.startsWith('image/')) return 'images';
  if (mt.startsWith('audio/')) return 'audio';
  if (mt.startsWith('video/')) return 'video';
  // quick heuristic for Google Docs types and common office docs
  if (mt.includes('google-apps') || mt.includes('msword') || mt.includes('officedocument')) return 'docs';
  return 'other';
}

export default function DriveBrowser({ folderId }: Props): React.ReactElement {
  const [state, setState] = React.useState<State>({
    loading: false,
    files: [],
    isAuthed: false,
    filter: 'all'
  });

  const fetchFiles = React.useCallback(async () => {
    if (!folderId) {
      setState(s => ({ ...s, error: 'Missing Drive folder ID (see README)' }));
      return;
    }
    setState(s => ({ ...s, loading: true, error: undefined }));
    try {
      const token = await ensureDriveAccessToken(scopes);
      const all: DriveFile[] = [];
      let pageToken: string | undefined = undefined;
      do {
        const resp = await driveListFiles(token, folderId, pageToken);
        all.push(...resp.files);
        pageToken = resp.nextPageToken;
      } while (pageToken);
      setState(s => ({ ...s, files: all, loading: false, isAuthed: true }));
    } catch (err: any) {
      setState(s => ({ ...s, error: err?.message ?? 'Failed to load Drive files', loading: false }));
    }
  }, [folderId]);

  const signOut = React.useCallback(() => {
    revokeToken();
    setState(s => ({ ...s, isAuthed: false }));
  }, []);

  const filteredFiles = React.useMemo(() => {
    if (state.filter === 'all') return state.files;
    return state.files.filter(f => classify(f) === state.filter);
  }, [state.files, state.filter]);

  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 16 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {!state.isAuthed ? (
            <button onClick={fetchFiles} style={{ background: '#1f2937', color: '#fff', padding: '8px 12px', border: 0, borderRadius: 8, cursor: 'pointer' }}>
              Sign in to Google & Load Files
            </button>
          ) : (
            <>
              <button onClick={fetchFiles} style={{ background: '#3b82f6', color: '#fff', padding: '8px 12px', border: 0, borderRadius: 8, cursor: 'pointer' }}>
                Refresh
              </button>
              <button onClick={signOut} style={{ background: '#ef4444', color: '#fff', padding: '8px 12px', border: 0, borderRadius: 8, cursor: 'pointer' }}>
                Sign out
              </button>
            </>
          )}
          {state.loading && <span style={{ color: '#555' }}>Loading…</span>}
          {state.error && <span style={{ color: '#b91c1c' }}>{state.error}</span>}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <FilterButton label="All" active={state.filter === 'all'} onClick={() => setState(s => ({ ...s, filter: 'all' }))} />
          <FilterButton label="Docs" active={state.filter === 'docs'} onClick={() => setState(s => ({ ...s, filter: 'docs' }))} />
          <FilterButton label="PDF" active={state.filter === 'pdf'} onClick={() => setState(s => ({ ...s, filter: 'pdf' }))} />
          <FilterButton label="Images" active={state.filter === 'images'} onClick={() => setState(s => ({ ...s, filter: 'images' }))} />
          <FilterButton label="Audio" active={state.filter === 'audio'} onClick={() => setState(s => ({ ...s, filter: 'audio' }))} />
          <FilterButton label="Video" active={state.filter === 'video'} onClick={() => setState(s => ({ ...s, filter: 'video' }))} />
        </div>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
        {filteredFiles.map(file => (
          <li key={file.id} style={{ border: '1px solid #e5e7eb', borderRadius: 10, background: '#fafafa' }}>
            <a
              href={file.webViewLink ?? '#'}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'block', color: '#111', textDecoration: 'none', padding: 10 }}
              title={file.name}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 40, height: 40, background: '#e5e7eb', borderRadius: 8, display: 'grid', placeItems: 'center', fontSize: 12 }}>
                  {file.thumbnailLink ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={file.thumbnailLink} alt="" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 8 }} />
                  ) : (
                    <span>{classify(file).toUpperCase()}</span>
                  )}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file.name}</div>
                  <div style={{ color: '#555', fontSize: 12 }}>{file.mimeType}</div>
                </div>
              </div>
            </a>
          </li>
        ))}
        {filteredFiles.length === 0 && !state.loading && (
          <li style={{ color: '#555' }}>No files found in this folder.</li>
        )}
      </ul>
    </div>
  );
}

function FilterButton(props: { label: string; active: boolean; onClick: () => void }): React.ReactElement {
  return (
    <button
      onClick={props.onClick}
      style={{
        background: props.active ? '#111827' : '#e5e7eb',
        color: props.active ? '#fff' : '#111',
        padding: '6px 10px',
        border: 0,
        borderRadius: 8,
        cursor: 'pointer'
      }}
    >
      {props.label}
    </button>
  );
}

