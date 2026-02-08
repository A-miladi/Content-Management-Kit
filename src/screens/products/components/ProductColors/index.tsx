"use client";
import TickLine from "@/components/ui/Icons/TickLine";
import { IColor } from "@/types/product";
import React, { FC, useState } from "react";

interface IProductColorsProps {
  data: IColor[];
}

const ProductColors: FC<IProductColorsProps> = ({ data }) => {
  const [selectedColorIndex, setSelectedColorIndex] = useState<number | null>(
    null
  );

  return (
    <div className="w-full flex flex-col gap-3 mt-4">
      <div className="flex gap-2 flex-wrap">
        <p className="font-normal text-neutral-500">رنگ :</p>
        {data.map((item, idx) => (
          <p className="text-sm" key={idx}>
            {item?.title}
          </p>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {data.map((item, idx) => (
          <div
            key={idx}
            onClick={() =>
              setSelectedColorIndex(selectedColorIndex === idx ? null : idx)
            }
            className="w-6 h-6 rounded border border-neutral-300 relative flex items-center justify-center cursor-pointer"
            style={{ backgroundColor: item?.value }}
          >
            {selectedColorIndex === idx && (
              <div className=" h-[28px] absolute inset-0 flex flex-col items-center justify-between pt-0.5">
                <TickLine color="#000" size={18} />
                <hr className="w-full h-[1px] border-black" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductColors;
