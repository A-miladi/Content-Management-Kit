import Image, { StaticImageData } from "next/image";
import React, { FC } from "react";
import { colors } from "@/store/settings";
interface IProductBoxProps {
  image?: string | StaticImageData;
  title?: string;
  description: string;
  discount: string;
  price: string;
  percentDiscount: string;
}
const ProductsBox: FC<IProductBoxProps> = ({
  image,
  title,
  description,
  discount,
  price,
  percentDiscount,
}) => {
  return (
    <div className="flex w-full h-[190px] md:h-[377px] md:flex-col items-center justify-between py-2 px-4 max-md:gap-4 overflow-hidden bg-white md:border border-[#EDEDED] md:rounded-2xl md:shadow-md">
      <div className="md:w-full w-1/3 md:h-[60%] h-full flex items-center justify-center overflow-hidden">
        <Image src={image as string} alt="iphone16" height={170} />
      </div>

      <div className="md:w-full w-2/3 md:h-1/3 h-full flex items-center flex-col justify-center md:gap-2 gap-8">
        <div className="flex flex-col gap-2 w-full">
          <p className="text-lg font-medium truncate w-full">{title} </p>
          <p className="text-sm font-normal truncate text-[#6D6D6D]">
            {description}
          </p>
        </div>
        <div className="w-full flex pl-2 md:pl-0 items-end flex-col">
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
    </div>
  );
};

export default ProductsBox;
