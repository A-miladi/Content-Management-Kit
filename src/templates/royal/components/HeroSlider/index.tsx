"use client";
import React, { FC, useState } from "react";

import ArrowUp from "@/components/ui/Icons/ArrowUp";
import Image, { StaticImageData } from "next/image";
import { addCommas, toPersianNumber } from "@/utils/addCommas";
import Button from "@/components/ui/Button";
import ArrowLeft from "@/components/ui/Icons/ArrowLeft";
import { colors } from "@/store/settings";

interface IProps {
  data: IDatatype[];
}

interface IDatatype {
  image: StaticImageData | string;
  title: string;
  description: string;
  price: string;
  discount: string;
  percent: string;
  categoryId: string;
}

const HeroSlider: FC<IProps> = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? data.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === data.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full lg:w-[801px]  h-full flex items-center justify-center overflow-hidden  ">
      <div className=" w-full h-full  flex justify-center px-7 ">
        <div className=" w-[265px] h-[97px] md:w-[380px] md:h-[140px] lg:w-[573px] lg:h-[201px] relative">
          <div className=" w-full h-full absolute -right-5 lg:-right-8 p-1 lg:px-2 lg:py-4  rounded-xl lg:rounded-[30px]  bg-[#f0efef] shadow-sm">
            <Image
              alt=""
              width={800}
              height={800}
              src={data[currentIndex].image}
              className="w-[68px] lg:w-[242px] h-full rounded-lg lg:rounded-[20px]"
            />
          </div>

          <div className=" w-full h-full absolute -right-2 lg:-right-4 p-1 lg:px-3 lg:py-4 rounded-xl lg:rounded-[30px] bg-neutral-50">
            <Image
              alt=""
              width={800}
              height={800}
              src={data[currentIndex].image}
              className="w-[68px] lg:w-[242px] rounded-lg lg:rounded-[20px] h-full"
            />
          </div>

          <div className="w-full h-full absolute top-0 right-1 bg-white border flex p-2 lg:p-4 rounded-xl lg:rounded-[30px] gap-2 lg:gap-6">
            <div className="w-[98px] h-[81px] md:w-[180px] md:h-[125px] lg:h-[169px] lg:w-[242px]">
              <Image
                alt=""
                width={800}
                height={800}
                src={data[currentIndex].image}
                className="w-full h-full rounded-lg lg:rounded-[20px]"
              />
            </div>
            <div className="w-full flex flex-col justify-between">
              <div className="w-full flex flex-col gap-2 ">
                <h2
                  style={{ color: colors.textColor }}
                  className="w-full text-right truncate text-xs lg:text-xl lg:font-bold"
                >
                  {data[currentIndex].title}
                </h2>
                <p
                  style={{ color: colors.textColor }}
                  className=" hidden lg:flex text-[13px] font-normal truncate w-[169px] lg:w-[288px]"
                >
                  {data[currentIndex].description}
                </p>

                <div className="w-full flex flex-col justify-between items-start ">
                  <div className="w-full flex justify-between  ">
                    {data[currentIndex].percent &&
                      data[currentIndex].percent.length > 0 && (
                        <div className=" flex gap-1">
                          <div className="  flex relative ">
                            <p className=" font-normal text-xs text-neutral-500 ">
                              {toPersianNumber(
                                addCommas(data[currentIndex].discount || "")
                              )}
                            </p>

                            <hr className="w-full h-[1px] bg-neutral-300 absolute top-2 right-0" />
                          </div>
                          <p className=" font-normal text-xs text-neutral-500 ">
                            تومان
                          </p>
                        </div>
                      )}

                    <p className="font-normal text-xs flex  justify-end w-full">
                      {toPersianNumber(addCommas(data[currentIndex].price))}
                      تومان
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:bottom-8 flex justify-start lg:justify-end">
                <Button
                  style={{ backgroundColor: colors.secondary }}
                  className=" rounded-full flex justify-between items-center text-[10px] lg:text-base font-semibold w-[103px] lg:w-[204px] h-[27px] lg:h-[50px] p-[2px] "
                >
                  <p className=" flex-1 text-white">مشاهده همه</p>
                  <div className="bg-white flex justify-center items-center rounded-full w-[23px] h-[23px] lg:w-[46px] lg:h-[46px] shadow-xl">
                    {
                      <ArrowLeft
                        color="#A20F33"
                        size={18}
                        className=" lg:w-6"
                      />
                    }
                  </div>
                </Button>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      <div className="w-full absolute flex justify-between gap-3 px-[40px] lg:px-0">
        <button
          onClick={prevSlide}
          className="w-6 h-6 lg:w-[50px] lg:h-[50px] flex items-center justify-center bg-white rounded-full border"
        >
          {<ArrowUp color="#000" className=" rotate-90" size={12} />}
        </button>

        <button
          onClick={nextSlide}
          className="w-6 h-6 lg:w-[50px] lg:h-[50px] flex items-center justify-center bg-white rounded-full border "
        >
          {<ArrowUp color="#000" className=" -rotate-90" size={12} />}
        </button>
      </div>
    </div>
  );
};

export default HeroSlider;
