interface FieldProps {
  [key: string]:
    | string
    | number
    | boolean
    | Array<string | number>
    | FieldProps;
}

export interface PageContent {
  root: {
    props: Record<string, FieldProps>;
  };
  zones: Record<string, FieldProps>;
  content: Array<{
    type: string;
    props: Record<string, FieldProps>;
  }>;
}
export interface Page {
  id: string;
  path: string;
  content: PageContent;
  createdAt: string;
  updatedAt: string;
  tenantId: string;
  websiteId: string;
}

export interface GetPageResponse {
  status: number;
  message: string;
  data: Page[];
}

export interface PageSelectionProps {
  currentPath: string;
  websiteData?: {
    id?: string;
    tenantId?: string;
  };
}

export interface GetPageByPathResponse {
  status: number;
  message: string;
  data: Page;
}
