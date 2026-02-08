import Plus from "@/components/ui/Icons/Plus";
import Trash from "@/components/ui/Icons/trash";
import { colors } from "@/store/settings";
import toPersianDigits from "@/utils/toPersianDigits";
import Image, { StaticImageData } from "next/image";
import React, { FC, useState } from "react";
interface IBasketProduct {
  image: string | StaticImageData;
  title: string;
  guarantee: string;
  color: string;
  colorName: string;
  percentDiscount: string;
  discount: string;
  price: string;
}
const BasketProduct: FC<IBasketProduct> = ({
  image,
  title,
  guarantee,
  color,
  colorName,
  percentDiscount,
  discount,
  price,
}) => {
  const [quantity, setQuantity] = useState(1);
  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };
  return (
    <section className="w-full flex items-center justify-between md:border md:rounded-2xl px-3 md:px-6 py-4 md:py-8 relative overflow-hidden">
      <button className="absolute top-3 left-3 md:left-5 md:top-7 p-1 md:p-2 rounded-full border">
        <Trash color="#B0B0B0" size={20} />
      </button>
      <Image
        className="hidden md:block"
        src={image as string}
        alt="iphone16"
        height={170}
      />

      <div className="flex h-full w-full md:w-2/3 flex-col md:gap-4">
        <div className="w-full flex flex-col h-3/4 justify-between md:border-b pb-4 max-md:gap-5">
          <div className="w-full flex h-full justify-between">
            <Image
              className="md:hidden block"
              src={image as string}
              alt="iphone16"
              height={100}
            />
            <div className="w-3/4 flex flex-col justify-between md:gap-2">
              <h2 className="text-lg font-medium">{title}</h2>
              <div className="flex md:flex-col w-full max-md:justify-between max-md:items-center md:gap-2">
                <p className="text-neutral-700 max-md:text-xs font-medium">
                  {guarantee}
                </p>
                <div
                  style={{ borderColor: color }}
                  className="pl-2 pr-1 md:w-[31%] h-8 py-0.5 flex items-center justify-between border rounded-lg md:gap-0 gap-2"
                >
                  <span
                    style={{ background: color }}
                    className="h-full w-6 rounded-md"
                  />
                  <p className="text-xs text-neutral-800 truncate">
                    {colorName}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-1/5 w-full flex items-end justify-between">
          <div className="flex items-center justify-center gap-2 border p-1.5 rounded-lg border-neutral-50 shadow-md">
            <button
              onClick={handleIncrement}
              style={{ borderColor: colors.secondary }}
              className="w-6 h-6 border text-[#6D6D6D] flex items-center justify-center rounded text-xs"
            >
              <Plus size={8} color={colors.secondary} />
            </button>
            <p
              style={{ color: colors.secondary }}
              className="text-sm font-normal"
            >
              {toPersianDigits(quantity.toString())}
            </p>
            <button
              onClick={handleDecrement}
              style={{ borderColor: colors.secondary }}
              className="w-6 h-6 flex items-center justify-center border rounded"
            >
              {quantity <= 1 ? (
                <Trash size={12} color={colors.secondary} />
              ) : (
                <p
                  style={{ color: colors.secondary }}
                  className="text-2xl pt-0.5"
                >
                  -
                </p>
              )}
            </button>
          </div>
          <div className="flex w-[66%] justify-between items-end md:items-center max-md:flex-col gap-2 md:gap-0 max-md:pt-4">
            <div className="flex gap-4 items-center">
              <button
                style={{ backgroundColor: colors.secondary }}
                className="md:w-16 w-12 pt-1 h-5 md:py-4 flex items-center justify-center rounded-lg text-xs md:text-sm font-semibold text-white"
              >
                {toPersianDigits(percentDiscount)} ٪
              </button>
              <p
                className="text-sm min-w-14 truncate"
                style={{ color: colors.secondary }}
              >
                {`${toPersianDigits(discount)} تومان`}
              </p>
            </div>
            <p className="text-sm min-w-14 truncate">{`${toPersianDigits(price || "0")} تومان`}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BasketProduct;
