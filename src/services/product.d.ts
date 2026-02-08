//Media type
export type IMediaType =
  | "IMAGE"
  | "VIDEO"
  | "MUSIC"
  | "DOCUMENT"
  | "APP"
  | "OTHER";
//Delivery type
export type IDeliveryType =
  | "FREE"
  | "PAYMENT_ON_SITE"
  | "FIXED_RATE"
  | "POST_SERVICES";

//product type
export type IStockStatus = "AVAILABLE" | "NOT_AVAILABLE" | "IN_DRAFT";
export interface IProduct {
  status: number;
  message: string;
  data: IData;
}
export interface IDeleteProduct {
  status: number;
  message: string;
}
export interface IProductDataResponse {
  status: number;
  message: string;
  data: IProductData;
}
export interface IData {
  limit: number;
  page: number;
  totalPages: number;
  totalProduct: number;
  products: IProductData[];
}
export interface IProductData {
  id: string | null;
  name: string;
  sku: string;
  description: string;
  virtual: number;
  downloadable: number;
  sale_price: string;
  regular_price: string;
  onSale: 0 | 1;
  stock_quantity: number | null;
  stock_one: boolean;
  stock_status: IStockStatus;
  total_sales: number | null;
  technical_detail: object;
  commentCount: number;
  averageStar: string;
  websiteId: string;
  createdAt: string;
  tenantId: string;
  Categories: ICategories[];
  MediaItem: IMediaItems[];
  Features: IProductFeatureData[];
  FeaturesValue: IFeatureValue[];
}
export interface IMediaItems {
  Media: IMediaItemMedia;
  id: string;
  productId: string;
  mediaId: string;
  alt: string;
  description: string;
}
export interface IMediaItemMedia {
  id: string;
  tenantId: string;
  type: IMediaType;
  url: string;
  websiteId: string;
}
export interface ICategories {
  productId: string;
  categoryId: string[];
  assignedAt: string;
  category: ICategory;
}
export interface ICategory {
  id: string;
  name: string;
  slug: string;
  parentId: string;
  websiteId: string;
  tenantId: string;
}
export interface IProductFeature {
  status: number;
  message: string;
  data: IProductFeatureData[];
}
export interface IProductFeatureData {
  id?: string;
  productId: string;
  feature: string;
  FeatureValue?: IFeatureValue[];
}
export interface IFeatureValue {
  id?: string;
  featureId: string;
  name?: string;
  rate?: string;
  Length?: string;
  Width?: string;
  Height?: string;
  stock_quantity?: number;
  stock_status?: IStockStatus;
}
