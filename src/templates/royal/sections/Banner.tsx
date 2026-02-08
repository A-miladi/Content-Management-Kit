import Image from "next/image";
import React from "react";
import bannerOne from "../assets/image/bannerOne.png";
import bannerTwo from "../assets/image/bannerTwo.png";
import bannerThird from "../assets/image/bannerThird.png";
import whyUsTopFrame from "../assets/image/Frame_Why Us.svg";
import Button from "@/components/ui/Button";
import ArrowLeft from "@/components/ui/Icons/ArrowLeft";
import { colors } from "@/store/settings";

function BANNER() {
  return (
    <section className="w-full mb-10 lg:mb-[104px] bg-[#FFD2D6A3]  pt-24 md:pt-[180px] lg:pt-[180px] xl:pt-[240px] pb-6 md:p-b-[51px] flex flex-col justify-end items-center relative">
      <div className="w-full flex absolute z-20 top-0 left-1/2 transform -translate-x-1/2">
        <Image
          src={whyUsTopFrame}
          alt=""
          width={800}
          height={800}
          className="w-full"
        />
      </div>

      <div className="flex flex-col lg:flex-row justify-between max-w-[1225px] px-5 xl:px-0 gap-2 md:gap-5  ">
        <div className="w-full lg:w-1/2 flex items-center justify-between gap-2 md:gap-5 bg-slate-">
          <div className="w-1/2 h-full relative">
            <Image
              alt=""
              width={800}
              height={800}
              src={bannerTwo}
              className="w-full h-full  md:w-[302px] md:h-[331]"
            />
      
            <div className="w-full absolute bottom-3 lg:bottom-8 flex justify-center">
              <Button style={{color:colors.textColor}} className="rounded-full flex justify-between items-center text-[10px] lg:text-base font-semibold w-[128px] lg:w-[204px] h-8 lg:h-[50px] bg-white p-[2px] ">
                <p className=" flex-1">مشاهده محصولات</p>
                <div style={{backgroundColor:colors.secondary}} className=" flex justify-center items-center rounded-full w-[23px] h-[23px] lg:w-[46px] lg:h-[46px]">
                  {<ArrowLeft color="#fff" className=" lg:w-6" />}
                </div>
              </Button>
            </div>
          </div>

          <div className="w-1/2 h-full relative">
            <Image
              alt=""
              width={800}
              height={800}
              src={bannerThird}
              className="w-full h-full md:w-[302px] md:h-[331]"
            />
            {/* show product button */}
            <div className="w-full absolute bottom-3 lg:bottom-8 flex justify-center">
              <Button style={{color:colors.textColor}} className=" rounded-full flex justify-between items-center text-[10px] lg:text-base font-semibold w-[128px] lg:w-[204px] h-8 lg:h-[50px] bg-white p-[2px] ">
                <p className=" flex-1">مشاهده محصولات</p>
                <div  style={{backgroundColor:colors.secondary}}  className=" flex justify-center items-center rounded-full w-[23px] h-[23px] lg:w-[46px] lg:h-[46px]">
                  {<ArrowLeft color="#fff" className=" lg:w-6" />}
                </div>
              </Button>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 relative">
          <Image
            alt=""
            width={800}
            height={800}
            src={bannerOne}
            className=" w-full md:h-[331]"
          />
          {/* show product button */}
          <div className="w-full absolute bottom-3 lg:bottom-8 flex justify-center">
            <Button style={{color:colors.textColor}} className=" rounded-full flex justify-between items-center text-[10px] lg:text-base font-semibold w-[128px] lg:w-[204px] h-8 lg:h-[50px] bg-white p-[2px] ">
              <p className=" flex-1">مشاهده محصولات</p>
              <div style={{backgroundColor:colors.secondary}} className=" flex justify-center items-center rounded-full w-[23px] h-[23px] lg:w-[46px] lg:h-[46px]">
                {<ArrowLeft color="#fff" className=" lg:w-6" />}
              </div>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BANNER;
