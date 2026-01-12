export type DriveFile = {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  iconLink?: string;
  thumbnailLink?: string;
  size?: string;
  webViewLink?: string;
};

export type DriveListResponse = {
  files: DriveFile[];
  nextPageToken?: string;
};

