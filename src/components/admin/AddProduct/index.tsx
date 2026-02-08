"use client";
import Inventory from "@/app/(admin)/dashboard/Inventory";
import { DashboardContentProps } from "@/app/(admin)/dashboard/product/add-product/page";
import { useAddProductContext } from "@/context/AddProductContext";
import { FC, ReactElement } from "react";
import AddVideoAndPhoto from "./AddVideoAndPhoto";
import Attribute from "./Attribute";
import LinkedProduct from "./LinkedProduct";
import Pricing from "./Pricing";
import ProductCategories from "./ProductCategories";
import ProductInfo from "./ProductInfo";

const AddProduct: FC = () => {
  const { currentContent: content } = useAddProductContext();

  const Dashboard: Record<DashboardContentProps, ReactElement> = {
    VIDEOS: <AddVideoAndPhoto />,
    INFO: <ProductInfo />,
    PRICE: <Pricing />,
    ATTRIBUTE: <Attribute />,
    INVENTORY: <Inventory />,
    CATEGORIES: <ProductCategories />,
    LINKED_PRODUCT: <LinkedProduct />,
  };

  const CurrentContent = Dashboard[content];
  return (
    <div className="w-full flex  overflow-y-auto h-full">{CurrentContent}</div>
  );
};

export default AddProduct;
