import Button from "@/components/ui/Button";
import BasketShopping from "@/components/ui/Icons/BasketShopping";
import { colors } from "@/store/settings";
import { addCommas, toPersianNumber } from "@/utils/addCommas";
import Image, { StaticImageData } from "next/image";
import { FC } from "react";

interface IProductProps {
  image: string | StaticImageData;
  title: string;
  description: string;
  percentDiscount?: string;
  price: string;
  discount?: string | undefined;
}

const ProductCard: FC<IProductProps> = ({
  image,
  title,
  description,
  percentDiscount,
  price,
  discount,
}) => {
  return (
    <div className="w-[270px] rounded-[30px] h-[354px] border border-neutral-100 p-4 flex flex-col justify-between bg-white ">

      <div className="w-full flex flex-col">
        <h4 style={{color:colors.textColor}}>{title}</h4>
        <p className=" mt-3 mb-4 truncate font-normal text-neutral-500 text-sm">
          {description}
        </p>


        <div className="w-full flex justify-between  ">
          {percentDiscount && percentDiscount.length > 1 && (
            <div className=" flex gap-1">
              <div className="  flex relative ">
                <p className=" font-normal text-xs text-neutral-500 ">
                  {toPersianNumber(addCommas(discount || ""))}
                </p>

                <hr className="w-full h-[1px] bg-neutral-300 absolute top-2 right-0" />
              </div>
              <p className=" font-normal text-xs text-neutral-500 ">تومان</p>
            </div>
          )}

          <p  className="font-normal text-xs flex  justify-end w-full">
            {toPersianNumber(addCommas(price))}تومان
          </p>
        </div>
      </div>


      <div className="w-full h-[205px] relative">
        <Image
          alt=""
          width={800}
          height={800}
          src={image}
          className="w-full h-full rounded-[20px]"
        />

       {discount && discount.length > 1 && (
         <div className="bg-[#FF4A4A] flex items-center justify-center absolute right-0 top-6 px-2 py-[2px] rounded-l-sm">
         <p className=" text-white text-sm font-bold">
           {toPersianNumber(percentDiscount || "")}%
         </p>
       </div>
       )}

        <div className="w-full absolute bottom-4 hidden  md:flex justify-center">
          <Button style={{color:colors.textColor}} className=" rounded-full flex justify-between items-center text-[10px] lg:text-base font-semibold w-[204px] h-[50px] bg-white p-[2px] ">
            <p className=" flex-1 text-base  font-bold">افزودن به سبد خرید</p>
            <div style={{backgroundColor:colors.secondary}} className="flex justify-center items-center rounded-full w-[46px] h-[46px] shadow-lg">
              {<BasketShopping color="#fff" size={28} />}
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
