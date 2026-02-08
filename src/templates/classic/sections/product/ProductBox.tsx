import Image, { StaticImageData } from "next/image";
import React, { FC } from "react";
import Iphone16 from "../../assets/images/iphone16.png";
import { colors } from "@/store/settings";
interface IProductBoxProps {
  image?: string | StaticImageData;
  title?: string;
  description: string;
  discount: string;
  price: string;
  percentDiscount: string;
}
const ProductBox: FC<IProductBoxProps> = ({
  image,
  title,
  description,
  discount,
  price,
  percentDiscount,
}) => {
  return (
    <div className="flex w-full  flex-col items-center gap-8 p-4 overflow-hidden bg-white border border-[#EDEDED] rounded-2xl shadow-md">
      <Image src={image ? image : Iphone16} alt="iphone16" height={170} />
      <div className="flex flex-col gap-2 w-full">
        <p className="text-lg font-medium truncate w-full">{title} </p>
        <p className="text-sm font-normal truncate text-[#6D6D6D]">
          {description}
        </p>
      </div>
      <div className="w-full flex items-end flex-col">
        <span
          style={{ color: colors.secondary }}
          className="text-xs font-normal w-full text-left"
        >
          {discount} تومان
        </span>
        <div className=" w-full py-1 flex justify-between items-center">
          <button
            style={{ backgroundColor: colors.secondary }}
            className="px-3 py-1 flex items-center justify-center rounded-lg text-sm font-semibold text-white"
          >
            {percentDiscount} ٪
          </button>
          <span className="text-sm font-normal">{price} تومان</span>
        </div>
      </div>
    </div>
  );
};

export default ProductBox;
