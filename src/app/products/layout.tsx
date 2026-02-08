import { selectedTemplate } from "@/config";
import dynamic from "next/dynamic";
import React from "react";

const Navbar = dynamic(
  () => import(`@/templates/${selectedTemplate}/sections/Navbar`)
);
const Footer = dynamic(
  () => import(`@/templates/${selectedTemplate}/sections/Footer`)
);

function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className=" overflow-hidden w-full flex flex-col items-center relative">
      <Navbar />
      <div className="w-full h-full flex items-center justify-center relative">
        {children}
      </div>
      <Footer />
    </div>
  );
}

export default ProductsLayout;
