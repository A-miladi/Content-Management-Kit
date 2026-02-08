"use client";

import SideBar from "@/components/admin/Sidebar";
import { AddProductContextProvider } from "@/context/AddProductContext";
import { ReactNode } from "react";

function LayoutContent({ children }: { children: ReactNode }) {
  return (
    <main className="w-full flex h-screen">
      <SideBar />
      {children}
    </main>
  );
}

function AddProductLayout({ children }: { children: ReactNode }) {
  return (
    <AddProductContextProvider>
      <LayoutContent>{children}</LayoutContent>
    </AddProductContextProvider>
  );
}

export default AddProductLayout;
