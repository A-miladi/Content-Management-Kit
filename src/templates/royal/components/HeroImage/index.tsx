import Image from "next/image";
import React from "react";
import heroImage from "../../assets/image/heroImage.png";

function HeroImage() {
  return (
    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-start">
      <Image
        alt=""
        width={800}
        height={800}
        src={heroImage}
        className="w-[219px] lg:w-[489px]"
      />
    </div>
  );
}

export default HeroImage;
