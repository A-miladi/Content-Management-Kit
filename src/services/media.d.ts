export type UploadMediaRes = {
  status: number;
  message: string;
  data: UploadMediaData;
  key: string;
};

export type UploadMediaData = {
  id: string;
  tenantId: string;
  websiteId: string;
  url: string;
  type: IMediaType;
};
