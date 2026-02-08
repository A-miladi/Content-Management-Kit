import Button from "@/components/ui/Button";
import ArrowLeft from "@/components/ui/Icons/ArrowLeft";
import { colors } from "@/store/settings";
import React from "react";

function TextContent() {
  return (
    <div className="w-full lg:w-1/2 flex flex-col items-start justify-center">
      <h1 style={{color:colors.textColor}} className="text-2xl md:text-[28px] lg:text-[32px] xl:text-[40px] font-extrabold">
        زیبایــی پایـدار،
        <span className="text-[#A20F33]">با محصـولات مـا</span>
      </h1>

      <p style={{color:colors.textColor}} className=" text-justify lg:mt-6 lg:mb-8 mt-3 mb-4 font-medium text-xs md:text-base lg:text-[18px] xl:text-[24px] leading-[24px] lg:leading-[43px]">
        با محصولات ما، زیبایی را فراتر از زمان تجربه کنید.فرمول‌های تخصصی ما نه
        تنها ظاهر شما را درخشان می‌کند، بلکه با مواد مغذی و طبیعی سلامت و طراوت
        پوست و موی شما را حفظ می‌کند.
      </p>

      <div className="w-full lg:bottom-8 flex">
        <Button style={{backgroundColor:colors.secondary}} className=" rounded-full flex justify-between items-center text-white text-[10px] lg:text-base font-semibold w-[128px] lg:w-[204px] h-8 lg:h-[50px] p-[2px] ">
          <p className=" flex-1">مشاهده محصولات</p>
          <div className="bg-white flex justify-center items-center rounded-full w-[28px] h-[28px] lg:w-[46px] lg:h-[46px]">
            {<ArrowLeft color="#A20F33" size={24} className=" lg:w-6" />}
          </div>
        </Button>
      </div>
    </div>
  );
}

export default TextContent;
