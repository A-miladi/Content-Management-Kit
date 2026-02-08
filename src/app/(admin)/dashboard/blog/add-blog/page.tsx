"use client";
import AddBlog from "@/components/admin/AddBlog";
import React from "react";

export type BlogContentProps = "ADD_BLOG" | "ADD_CATEGORY";
export default function AddBlogPage() {
  return (
    <div className="md:px-8 py-4 w-full">
      <AddBlog />
    </div>
  );
}
