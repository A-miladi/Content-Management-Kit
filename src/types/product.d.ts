export interface IColor {
  title: string;
  value: string;
}

export interface IAttributes {
  title: string;
  value: string;
}

export type ProductDetailsTab = "SPECIFICATIONS" | "REVIEW" | "COMMENTS";

interface IComment {
  firstName: string;
  lastName: string;
  rate: number;
  avatar: string | StaticImport;
  date: string;
  description: string;
}

//Stock status
export type IStockStatus = "AVAILABLE" | "NOT_AVAILABLE" | "IN_DRAFT";

export interface IProductFeature {
  productId: string;
  featureId: string;
}

export interface IFeatureValue {
  featureId: string;
  name: string;
  rate?: number;
  Length?: number;
  Width?: number;
  Height?: number;
  stock_quantity?: number;
  stock_status: IStockStatus;
}

export interface IProductResponse {
  id: string | null;
  name: string;
  sku: string;
  description?: string;
  virtual?: number;
  downloadable?: number;
  regular_price?: string;
  sale_price?: string;
  onSale: number;
  stock_quantity?: number;
  stock_one: ?boolean;
  stock_status?: string;
  total_sales?: number | null;
  technical_detail?: string[];
  commentCount?: number;
  averageStar?: string;
  websiteId: string;
  createdAt?: string;
  tenantId?: string;
  categoryId: string[];
  MediaItem?: IMediaItems[];
  Features?: IProductFeature[];
  FeaturesValue?: IFeatureValue[];
}
