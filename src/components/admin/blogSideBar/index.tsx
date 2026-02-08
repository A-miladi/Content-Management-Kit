"use client";
import { BlogContentProps } from "@/app/(admin)/dashboard/blog/add-blog/page";
import Button from "@/components/ui/Button";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Plus from "@/components/ui/Icons/Plus";
import ToggleSwitch from "@/components/ui/Switcher";
import { useAddBlogContext } from "@/context/AddBlogContext";
import { useAddProduct } from "@/store/useAddProduct";
import { FC, useState } from "react";

const menuItems = [
  { key: "ADD_BLOG", label: "افزودن نوشته جدید" },
  { key: "ADD_CATEGORY", label: "ایجاد دسته‌بندی" },
];

const BlogSideBar: FC = () => {
  const { currentContent, setCurrentContent } = useAddBlogContext();
  const { product } = useAddProduct();
  const [onSaleStatus, setOnSaleStatus] = useState(true);

  return (
    <div className="flex flex-col h-full w-full md:w-[280px] md:border-l border-neutral-100 pt-4 pb-4 px-4 gap-2">
      <div className="flex border-b md:pb-6 pb-4">
        <ToggleSwitch
          defaultOn={onSaleStatus}
          onToggle={() => setOnSaleStatus(!onSaleStatus)}
          label="وضعیت نمایش نوشته در سایت"
          className="h-10 max-md:justify-between max-md:border-solid max-md:bg-neutral-100"
        />
      </div>

      <div className=" w-full flex md:flex-col gap-4 mt-2 md:my-4 max-md:border-b max-md:pb-4">
        {menuItems.map(({ key, label }) => {
          return (
            <div
              key={key}
              className={`w-full relative flex items-center justify-end cursor-pointer`}
              onClick={() => setCurrentContent(key as BlogContentProps)}
            >
              <div
                className={`flex items-center transition-all transform duration-300 justify-between px-3 h-10 rounded-lg bg-neutral-100 ${currentContent === key ? "w-[98%] border border-primary-700" : "w-full"}`}
              >
                <p
                  className={`text-xs font-medium ${
                    currentContent === key
                      ? "text-primary-700"
                      : "text-neutral-900"
                  }`}
                >
                  {label}
                </p>
                <ArrowDown
                  color={currentContent === key ? "#019460" : "#3D3D3D"}
                  className="rotate-90"
                  size={18}
                />
              </div>

              <div
                className={`hidden md:block absolute h-[94%] transition-all transform duration-300 -z-10 w-[10%] rounded-r-xl bg-primary-700 ${
                  currentContent === key ? "right-0" : "right-2"
                }`}
              />
            </div>
          );
        })}
      </div>

      <Button
        disabled={!product.id}
        className="w-full h-10 gap-2 hidden md:flex"
      >
        <Plus color="#e7e7e7" size={12} />
        <p className="text-xs font-medium">ثبت بلاگ</p>
      </Button>
    </div>
  );
};

export default BlogSideBar;
