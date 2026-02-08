"use client";
import { FC, useState } from "react";
import Button from "@/components/ui/Button";
import Plus from "@/components/ui/Icons/Plus";
import ToggleSwitch from "@/components/ui/Switcher";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { DashboardContentProps } from "@/app/(admin)/dashboard/product/add-product/page";
import { useAddProduct } from "@/store/useAddProduct";
import { useAddProductContext } from "@/context/AddProductContext";

const menuItems = [
  { key: "INFO", label: "اطلاعات محصول", isDisabledTab: false },
  { key: "CATEGORIES", label: "دسته بندی محصولات", isDisabledTab: false },
  { key: "PRICE", label: "قیمت گذاری", isDisabledTab: true },
  { key: "VIDEOS", label: "تصویر و ویدئو محصول", isDisabledTab: true },
  { key: "INVENTORY", label: "فهرست موجودی", isDisabledTab: true },
  { key: "ATTRIBUTE", label: "ویژگی‌های محصول", isDisabledTab: true },
  { key: "LINKED_PRODUCT", label: "محصولات پیوند شده", isDisabledTab: true },
];

const SideBar: FC = () => {
  const { currentContent, setCurrentContent } = useAddProductContext();
  const { product } = useAddProduct();
  console.log(product);
  const [onSaleStatus, setOnSaleStatus] = useState(true);
  const hasProductId = Boolean(product.id);

  return (
    <div className="flex flex-col h-full w-[280px] border-l border-neutral-100 pt-4 pb-4 px-4 gap-2">
      <div className="flex flex-col gap-4">
        <div className="w-full flex flex-col gap-2 ">
          <Button className="w-full gap-2  h-10 border border-primary-700 hover:border-primary-400 border-dashed bg-transparent">
            <Plus color="#019460" size={12} />
            <p className="text-xs text-neutral-700 font-medium">
              اضافه کردن محصول از{" "}
              <span className="text-red-500">دیجی‌کالا</span>
            </p>
          </Button>
          <ToggleSwitch
            defaultOn={onSaleStatus}
            onToggle={() => setOnSaleStatus(!onSaleStatus)}
            label="وضعیت نمایش محصول"
            className="h-10"
          />
        </div>
      </div>

      <div className=" w-full flex flex-col gap-4 my-6">
        {menuItems.map(({ key, label, isDisabledTab }) => {
          const isDisabled = isDisabledTab && !hasProductId;
          return (
            <div
              key={key}
              onClick={() =>
                !isDisabled && setCurrentContent(key as DashboardContentProps)
              }
              className={`w-full relative flex items-center justify-end cursor-pointer ${
                isDisabled ? "cursor-not-allowed" : ""
              }`}
            >
              <div
                className={`flex items-center transition-all transform duration-300 justify-between px-3 h-10 rounded-lg ${
                  isDisabled ? "bg-neutral-50" : "bg-neutral-100"
                } ${currentContent === key ? "w-[98%] border border-primary-700" : "w-full"}`}
              >
                <p
                  className={`text-xs font-medium ${
                    isDisabled
                      ? "text-neutral-200"
                      : currentContent === key
                        ? "text-primary-700"
                        : "text-neutral-900"
                  }`}
                >
                  {label}
                </p>
                <ArrowDown
                  className="rotate-90"
                  size={18}
                  color={
                    isDisabled
                      ? "#A0A0A0"
                      : currentContent === key
                        ? "#019460"
                        : "#3D3D3D"
                  }
                />
              </div>
              {!isDisabled && (
                <div
                  className={`absolute h-[94%] transition-all transform duration-300 -z-10 w-[10%] rounded-r-xl bg-primary-700 ${
                    currentContent === key ? "right-0" : "right-2"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <Button disabled={!product.id} className="w-full h-10 gap-2">
        <Plus color="#e7e7e7" size={12} />
        <p className="text-xs font-medium">ذخیره تغییرات</p>
      </Button>
    </div>
  );
};

export default SideBar;
