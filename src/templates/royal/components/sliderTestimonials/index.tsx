"use client";

import Rating from "@/components/rating/index.";
import ArrowUp from "@/components/ui/Icons/ArrowUp";
import { useState } from "react";

const slides = [
  {
    name: "سارا محسنی",
    description:
      "  محصولات رویال بی‌نظیر هستند! هر چیزی که سفارش دادم با بسته‌بندی شیک و در سریع‌ترین زمان به دستم رسید. کیفیت محصولات فوق‌العاده است!",
      rate:5
  },
  {
    name: "سارا علوی",
    description: "  محصولات رویال بی‌نظیر هستند! ق‌العاده است!",
    rate:3
  },
  {
    name: "سارا رحمانی",
    description:
      "  محصولات رویال بی‌نظیر هستند! هر چیزی که سفارش دادم با بسته‌بندی شیک و در سریع‌ترین زمان به دستم رسید. کیفیت محصولات فوق‌العاده است!",
      rate:4
  },
  {
    name: "سارا اکبری",
    description:
      "  محصولات رویال بی‌نظیر هستم رسید. کیفیت محصولات فوق‌العاده است!",
      rate:1
  },
];

const SliderTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-white">
      {/* Display only the current slide */}
      <div className=" w-full h-full ">
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center gap-4">
            <p className="text-xs lg:text-base font-semibold">
              {slides[currentIndex].name}
            </p>
          </div>
          <Rating rating={slides[currentIndex].rate} /> 
        </div>
        <div className="mt-[14px] lg:mt-4 w-full">
          <p className="font-normal text-xs lg:text-sm leading-[15px] lg:leading-[25px] text-justify">
            {slides[currentIndex].description}
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute flex gap-3 bottom-0 left-0">
        <button
          onClick={prevSlide}
          className="w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center bg-white rounded-full border"
        >
          {<ArrowUp color="#000" className=" rotate-90" size={12} />}
        </button>

        <button
          onClick={nextSlide}
          className="w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center bg-white rounded-full border "
        >
          {<ArrowUp color="#000" className=" -rotate-90" size={12} />}
        </button>
      </div>
    </div>
  );
};

export default SliderTestimonials;
