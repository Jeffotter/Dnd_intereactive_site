import React from 'react';
import DriveBrowser from '../components/DriveBrowser';

export default function Campaign(): React.ReactElement {
  return (
    <section>
      <h1 style={{ marginBottom: 12 }}>Campaign Materials</h1>
      <p style={{ color: '#444', marginBottom: 20 }}>
        Browse campaign docs, images, audio, and videos directly from your Google Drive folder.
      </p>
      <DriveBrowser folderId={import.meta.env.VITE_DRIVE_FOLDER_ID ?? ''} />
    </section>
  );
}

