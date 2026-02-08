export interface IProductFeature {
  status: number;
  message: string;
  data: IDataResponse;
}
export interface IDataResponse {
  id: string;
  productId: string;
  feature: string;
}
