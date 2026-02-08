import { IAttributes } from "@/types/product";
import React, { FC } from "react";

interface IProductAttributesProps {
  data: IAttributes[];
}

const ProductAttributes: FC<IProductAttributesProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-4 mt-4">
      <p className="font-normal text-neutral-950">ویژگی‌های اصلی :</p>
      <div className="w-full flex overflow-x-auto lg:flex-wrap gap-4 pb-2 lg:pb-0">
        {data.map((item, idx) => (
          <div key={idx} className="min-w-[148px] flex flex-col gap-2 p-2 bg-neutral-50 rounded-lg">
            <p className="text-xs text-neutral-500">{item.title}</p>
            <p className="text-xs truncate">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductAttributes;
