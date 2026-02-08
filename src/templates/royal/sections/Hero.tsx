import React from "react";
import TextContent from "../components/HeroTextContent";
import HeroImage from "../components/HeroImage";
import HeroCategorySlider from "../components/HeroCategorySlider";
import { colors } from "@/store/settings";

function HERO() {
  return (
    <div style={{backgroundColor:colors.primary}} className="w-full pb-[148px] pt-[96px] lg:pt-[211px]  lg:pb-[297px] flex flex-col justify-start relative ">
      <div className="w-full flex flex-col max-w-[1225px] m-auto px-5 xl:px-0 gap-[26px]">
        <div className="w-full flex flex-col-reverse lg:flex-row gap-[25px] lg:gap-0">
          <TextContent />
          <HeroImage />
        </div>
        <div className="w-full max-w-[1225px] m-auto px-5 xl:px-0  absolute -bottom-16 md:-bottom-32 lg:-bottom-24 left-1/2 transform -translate-x-1/2">
          <HeroCategorySlider />
        </div>
      </div>
    </div>
  );
}

export default HERO;
