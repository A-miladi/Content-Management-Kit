import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Image from "next/image";
import React from "react";
import Phones from "../assets/images/Phones.png";
import { colors } from "@/store/settings";

function Banner() {
  return (
    <div className="w-full h-2/3 md:h-[30%] relative flex justify-center items-center my-4">
      <div
        style={{ backgroundColor: colors.backgroundOpacity }}
        className="w-[90%] max-w-[1225px] h-full absolute z-10 rounded-xl"
      />
      <div
        className="w-full h-[95%] md:h-[90%]  bg-gradient-to-tl flex justify-center items-center max-md:items-end absolute z-20"
        style={{ backgroundColor: colors.primary }}
      >
        <div className="w-full max-w-[1225px] flex items-end md:items-center justify-center md:justify-between h-full px-2 md:px-16 relative">
          <div className="md:w-2/3 w-full h-[40%] md:h-full py-8 flex md:items-start items-center justify-between flex-col">
            <span className="flex text-xl md:text-2xl font-bold gap-2">
              <h2 className="text-white">جدید ترین مدل های</h2>
              <h3>موبایل همینجا در دیجی لند</h3>
            </span>
            <h2 className="md:text-xl text-sm text-white font-semibold">
              همیشه به‌روز باشید با آخرین تکنولوژی گوشی های هوشمند
            </h2>
            <button className="flex gap-2 items-center bg-white shadow-lg px-4 py-2 rounded-lg">
              <p className="text-sm md:text-lg">مشاهده همه</p>
              <ArrowDown className="rotate-90" color="black" size={20} />
            </button>
          </div>
          <div className="h-[500px] w-[600px] absolute flex md:left-1 items-center justify-center md:pb-4 max-md:-top-10">
            <Image src={Phones} alt="Classic" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
