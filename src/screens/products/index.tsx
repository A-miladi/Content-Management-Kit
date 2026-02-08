"use client";
import React, { useState } from "react";
import ProductTopBar from "./TopBar";
import Content from "./content";
import ProductSideBar from "./SideBar";
import toPersianDigits from "@/utils/toPersianDigits";
import { MustSellData } from "@/templates/classic/sections/MustSeller";
import ArrowUp from "@/components/ui/Icons/ArrowUp";
export type ProductType =
  | "MOST_VISITED"
  | "NEWEST"
  | "BESTSELLER"
  | "EXPENSIVE"
  | "CHEAP";
function Products() {
  const [currentContent, setCurrentContent] =
    useState<ProductType>("MOST_VISITED");
  const [isFilter, setIsFilter] = useState(false);
  const ProductLength = MustSellData.length;
  return (
    <main className="md:w-[90%] max-w-[1225px] py-4 md:py-8 flex gap-10">
      {isFilter && (
        <section className="md:w-2/6 w-full absolute h-full max-md:bg-white top-0 left-0 md:static">
          <ProductSideBar onClose={() => setIsFilter(!isFilter)} />
        </section>
      )}
      <section className="w-2/6 max-md:hidden">
        <ProductSideBar />
      </section>
      <section className="w-full flex flex-col">
        <div className="w-full flex max-md:flex-col max-md:items-center  max-md:justify-center">
          <div className="flex gap-1 items-center md:hidden w-[95%] pb-4 px-1">
            <p className="text-neutral-400 text-sm font-normal">
              فروشگاه دیجی‌لند
            </p>
            <ArrowUp className="-rotate-90" color="#5D5D5D" size={14} />
            <p className="text-neutral-400 text-sm font-normal">موبایل</p>
          </div>
          <ProductTopBar
            setCurrentContent={setCurrentContent}
            currentContent={currentContent}
            onClick={() => setIsFilter(true)}
          />
          <div className="md:hidden flex w-[95%] px-1 pt-2 items-center justify-between">
            <p className="text-neutral-700 text-xs">تعداد محصولات:</p>
            <p className=" text-neutral-700 text-xs">{`${toPersianDigits(ProductLength.toString())} کالا`}</p>
          </div>
        </div>
        <div className="w-full flex py-4">
          <Content content={currentContent} />
        </div>
      </section>
    </main>
  );
}

export default Products;
