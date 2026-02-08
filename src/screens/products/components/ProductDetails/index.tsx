import Star from "@/components/ui/Icons/Star";
import { toPersianNumber } from "@/utils/addCommas";
import { FC } from "react";
import ProductColors from "../ProductColors";
import { IAttributes, IColor } from "@/types/product";
import { colors } from "@/store/settings";
import ProductAttributes from "../ProductAttributes";

interface IProductDetails {
  title: string;
  englishTitle: string;
  rate: string;
  comment: string;
  productColors: IColor[];
  attributes: IAttributes[];
}

const ProductDetails: FC<IProductDetails> = ({
  productColors,
  title,
  englishTitle,
  rate,
  comment,
  attributes,
}) => {
  return (
    <div className="w-full py-4 lg:px-5 rounded-2xl lg:border flex flex-col ">
      <div className="flex flex-col gap-2">
        <h2 className="font-medium text-neutral-950">{title}</h2>
        <p className="text-xs font-normal text-neutral-400 ">{englishTitle}</p>
      </div>

      <div className="w-full flex gap-2 items-center mt-3">
        <div className="flex items-center gap-2">
          <Star size={24} />
          <p className="font-normal text-sm">{toPersianNumber(rate)}</p>
          <p className="font-normal text-sm">نظرات کاربران</p>
        </div>

        <div className="flex gap-1">
          <p
            style={{ color: colors.secondary }}
            className="font-normal text-sm"
          >
            {comment}
          </p>
          <p
            style={{ color: colors.secondary }}
            className="font-normal text-sm"
          >
            نظر
          </p>
        </div>
      </div>

      <hr className="bg-neutral-100 h-[1px] mt-4" />
      <ProductColors data={productColors} />
      <hr className="bg-neutral-100 h-[1px] mt-4" />
      <ProductAttributes data={attributes} />
      <hr className="bg-neutral-100 h-[1px] mt-4 lg:hidden" />
    </div>
  );
};

export default ProductDetails;
