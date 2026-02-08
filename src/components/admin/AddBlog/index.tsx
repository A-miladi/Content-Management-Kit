"use client";
import { BlogContentProps } from "@/app/(admin)/dashboard/blog/add-blog/page";
import { useAddBlogContext } from "@/context/AddBlogContext";
import { FC, ReactElement } from "react";
import ProductCategories from "../AddProduct/ProductCategories";
import AddBlogContext from "./AddBlogContext";

const AddBlog: FC = () => {
  const { currentContent: content } = useAddBlogContext();

  const Dashboard: Record<BlogContentProps, ReactElement> = {
    ADD_BLOG: <AddBlogContext />,
    ADD_CATEGORY: <ProductCategories />,
  };

  const CurrentContent = Dashboard[content];
  return (
    <div className="w-full flex overflow-y-auto h-full">{CurrentContent}</div>
  );
};

export default AddBlog;
