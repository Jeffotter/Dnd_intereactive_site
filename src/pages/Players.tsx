import React from 'react';
import DriveBrowser from '../components/DriveBrowser';

export default function Players(): React.ReactElement {
  return (
    <section>
      <h1 style={{ marginBottom: 12 }}>Players</h1>
      <p style={{ color: '#444', marginBottom: 20 }}>
        Optional: point this page at a different Drive subfolder (see README).
      </p>
      <DriveBrowser folderId={import.meta.env.VITE_PLAYERS_FOLDER_ID ?? (import.meta.env.VITE_DRIVE_FOLDER_ID ?? '')} />
    </section>
  );
}

