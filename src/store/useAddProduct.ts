import { IProductData } from "@/services/product";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialProductData: IProductData = {
  id: null,
  name: "",
  sku: "",
  description: "",
  virtual: 0,
  downloadable: 0,
  regular_price: "",
  sale_price: "",
  onSale: 1,
  stock_quantity: 0,
  stock_one: false,
  stock_status: "AVAILABLE",
  total_sales: null,
  technical_detail: [],
  commentCount: 0,
  averageStar: "",
  websiteId: "",
  createdAt: "",
  tenantId: "",
  Categories: [
    {
      productId: "",
      categoryId: [],
      assignedAt: "",
      category: {
        id: "",
        name: "",
        slug: "",
        parentId: "",
        websiteId: "",
        tenantId: "",
      },
    },
  ],
  MediaItem: [
    {
      id: "",
      productId: "",
      mediaId: "",
      alt: "",
      description: "",
      Media: {
        id: "",
        tenantId: "",
        type: "IMAGE",
        url: "",
        websiteId: "",
      },
    },
  ],
  Features: [],
  FeaturesValue: [],
};
interface IUserInfoStore {
  product: IProductData;
  setProduct: (v: Partial<IProductData>) => void;
}
export const useAddProduct = create<IUserInfoStore>()(
  persist(
    (set) => ({
      product: initialProductData,
      setProduct: (v: Partial<IProductData>) =>
        set((state) => ({ product: { ...state.product, ...v } })),
    }),
    {
      name: "product-data",
    }
  )
);
