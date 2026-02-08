import React, { FC, useState } from "react";
import { ProductType } from "..";
import Button from "@/components/ui/Button";
import FilterMenu from "@/components/ui/Icons/filterMenu";
import { colors } from "@/store/settings";
import { MustSellData } from "@/templates/classic/sections/MustSeller";
import toPersianDigits from "@/utils/toPersianDigits";
import Filter from "@/components/ui/Icons/filter";
interface IProductTopBar {
  setCurrentContent: (value: ProductType) => void;
  currentContent: ProductType;
  onClick?: () => void;
}
const TopBarItems: { key: ProductType; label: string }[] = [
  { key: "MOST_VISITED", label: "پربازدیدترین " },
  { key: "NEWEST", label: "جدیدترین" },
  { key: "BESTSELLER", label: "پرفروش ترین" },
  { key: "EXPENSIVE", label: "گران ترین" },
  { key: "CHEAP", label: "ارزان ترین" },
];
const ProductTopBar: FC<IProductTopBar> = ({
  setCurrentContent,
  currentContent,
  onClick,
}) => {
  const ProductLength = MustSellData.length;
  const CurrentLabel =
    TopBarItems.find((item) => item.key === currentContent)?.label || "";
  const [isItems, setIsItems] = useState(false);
  return (
    <div className="flex relative items-center justify-between md:w-full w-[95%] px-4 md:px-0 h-10 max-md:bg-neutral-50 rounded-lg">
      <button onClick={onClick} className="flex gap-1 md:hidden">
        <Filter color="#3D3D3D" size={20} />
        <p className="text-neutral-900">فیلترها</p>
      </button>
      <div className="flex gap-5">
        <Button
          onClick={() => setIsItems(!isItems)}
          className="bg-transparent gap-2"
        >
          <FilterMenu color="#3D3D3D" size={14} />
          <p className="text-neutral-900 text-lg font-normal">مرتب سازی:</p>
          <p className="text-neutral-900 text-lg font-normal">{CurrentLabel}</p>
        </Button>
        {isItems && (
          <div className="flex md:hidden max-md:flex-col absolute mt-1 bg-white max-md:w-1/2 h-52 rounded-xl border shadow-lg right-1/2 top-full items-center justify-around">
            {TopBarItems.map(({ key, label }) => (
              <button
                key={key}
                style={
                  currentContent === key
                    ? {
                        color: colors.secondary,
                        borderBottomColor: colors.secondary,
                        borderBottomWidth: 2,
                      }
                    : { color: "#4F4F4F" }
                }
                className={`bg-transparent pb-1 text-neutral-700 text-lg font-normal`}
                onClick={() => {
                  setCurrentContent(key);
                  setIsItems(false);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="flex max-md:hidden items-center gap-6">
          {TopBarItems.map(({ key, label }) => (
            <button
              key={key}
              style={
                currentContent === key
                  ? {
                      color: colors.secondary,
                      borderBottomColor: colors.secondary,
                      borderBottomWidth: 2,
                    }
                  : { color: "#4F4F4F" }
              }
              className={`bg-transparent pb-1 text-neutral-700 text-lg font-normal`}
              onClick={() => setCurrentContent(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="pl-2 text-neutral-700 max-md:hidden">{`${toPersianDigits(ProductLength.toString())} کالا`}</p>
    </div>
  );
};

export default ProductTopBar;
