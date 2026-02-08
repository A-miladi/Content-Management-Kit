import Image from "next/image";
import React from "react";
import banner from "../../assets/image/discountBanner.png";
import frame from "../../assets/image/discountFrame.png";
import discounrBadge from "../../assets/image/discountBadge.png";
import { colors } from "@/store/settings";
import ArrowDown from "@/components/ui/Icons/ArrowDown";

function DiscountBannerProduct() {
  return (
    <>
      <div className="hidden min-w-[270px] h-[360px]  lg:flex justify-center items-center relative ">
        <Image
          alt=""
          src={frame}
          width={800}
          height={800}
          className=" absolute top-0"
        />
        <Image
          alt=""
          src={discounrBadge}
          width={800}
          height={800}
          className=" w-[90px] absolute top-0"
        />
        <Image
          alt=""
          width={800}
          height={800}
          src={banner}
          className="w-full h-full"
        />
      </div>

      <div
        style={{ backgroundColor: colors.secondary }}
        className="w-full flex items-center justify-between px-3 py-[15px] rounded-lg relative lg:hidden"
      >
        <div className="bg-white rounded-full p-2 absolute -top-1/2 left-1/2 transform -translate-x-1/2 ">
          <Image
            src={discounrBadge}
            width={800}
            height={800}
            alt=""
            className="w-[52px] h-[52px]"
          />
        </div>
        <p className="text-xs font-bold text-white">تخفیفات شگفت انگیز</p>
        <div className="text-white flex items-center gap-2">
          <p className="text-sm font-normal">مشاهده همه</p>
          <ArrowDown color="currentColor" className=" rotate-90" size={18} />
        </div>
      </div>
    </>
  );
}

export default DiscountBannerProduct;
