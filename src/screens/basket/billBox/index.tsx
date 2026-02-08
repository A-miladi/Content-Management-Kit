import { colors } from "@/store/settings";
import React, { FC } from "react";
interface IBillBoxProps {
  price: string;
  discount: string;
  totalPrice: string;
}
const BillBox: FC<IBillBoxProps> = ({ price, discount, totalPrice }) => {
  return (
    <div className="w-full flex flex-col gap-4 max-md:bg-neutral-50">
      <p className="font-medium px-4 pt-2 md:pt-0 md:px-0">صورتحساب</p>
      <div className="w-full flex flex-col md:border md:rounded-2xl p-4 gap-4 md:shadow-md">
        <span className="flex items-center justify-between">
          <p className="text-sm ">قیمت محصولات </p>
          <p className="text-sm ">{price}</p>
        </span>
        <span className="flex justify-between">
          <p style={{ color: colors.secondary }} className="text-sm ">
            تخفیف محصولات
          </p>
          <p style={{ color: colors.secondary }} className="text-sm ">
            {discount}
          </p>
        </span>
        <span className="flex items-center justify-between">
          <p className="text-sm font-medium"> جمع کل </p>
          <p className="text-sm font-medium">{totalPrice}</p>
        </span>
        <button
          className="w-full h-8 text-white rounded-lg text-sm"
          style={{ backgroundColor: colors.primary }}
        >
          تایید و تکمیل سفارش
        </button>
      </div>
    </div>
  );
};

export default BillBox;
