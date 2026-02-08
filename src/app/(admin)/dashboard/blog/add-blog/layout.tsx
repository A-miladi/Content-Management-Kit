"use client";
import BlogSideBar from "@/components/admin/blogSideBar";
import { AddBlogContextProvider } from "@/context/AddBlogContext";
import { ReactNode } from "react";

function LayoutContent({ children }: { children: ReactNode }) {
  return (
    <main className="w-full flex h-screen max-md:flex-col">
      <BlogSideBar />
      {children}
    </main>
  );
}
export default function AddBlogLayout({ children }: { children: ReactNode }) {
  return (
    <AddBlogContextProvider>
      <LayoutContent>{children}</LayoutContent>
    </AddBlogContextProvider>
  );
}
