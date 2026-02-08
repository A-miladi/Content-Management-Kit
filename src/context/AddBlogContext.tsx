"use client";

import { BlogContentProps } from "@/app/(admin)/dashboard/blog/add-blog/page";
import { createContext, ReactNode, useContext, useState } from "react";

interface IAddProductContextType {
  currentContent: BlogContentProps;
  setCurrentContent: (content: BlogContentProps) => void;
}

const ContentContext = createContext<IAddProductContextType | undefined>(
  undefined
);

export function AddBlogContextProvider({ children }: { children: ReactNode }) {
  const [currentContent, setCurrentContent] =
    useState<BlogContentProps>("ADD_BLOG");

  return (
    <ContentContext.Provider value={{ currentContent, setCurrentContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useAddBlogContext() {
  const blogContext = useContext(ContentContext);
  if (blogContext === undefined) {
    throw new Error("useAddBlogContext must be used within a ContentProvider");
  }
  return blogContext;
}
