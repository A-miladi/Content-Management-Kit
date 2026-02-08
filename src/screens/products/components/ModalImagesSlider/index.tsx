"use client";
import Button from "@/components/ui/Button";
import ArrowUp from "@/components/ui/Icons/ArrowUp";
import Gallery from "@/components/ui/Icons/Gallery";
import Heart from "@/components/ui/Icons/Heart";
import Share from "@/components/ui/Icons/Share";
import Image from "next/image";
import { FC, useState } from "react";

interface ISliderProps {
  showArrows: boolean;
  isShowAllImages: () => void;
  images: string[];
}

const ModalImageSlider: FC<ISliderProps> = ({
  showArrows,
  isShowAllImages,
  images,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full flex flex-col items-center">
      <p className="font-bold text-2xl pb-6 pt-8">
        گوشی موبایل سامسونگ مدل Galaxy S24 Ultra
      </p>
      <div className="relative">
        <div className="w-[348px] h-[311px] overflow-hidden border rounded-2xl relative">
          <Image
            width={800}
            height={800}
            src={images[currentIndex]}
            alt="Selected"
            className="w-full object-cover"
          />
          <div className=" absolute top-4 right-3 flex flex-col gap-[5px]">
            <Button className="p-1 bg-neutral-100">
              <Heart size={16} color="#000" />
            </Button>

            <Button className="p-1 bg-neutral-100">
              <Share size={16} color="#000" />
            </Button>
          </div>
        </div>
        {showArrows && (
          <>
            <button
              onClick={prevSlide}
              className="absolute -left-12 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-xl shadow-custom_shadow"
            >
              <ArrowUp color="#000" size={18} className=" -rotate-90" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute -right-12 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-xl shadow-custom_shadow"
            >
              <ArrowUp color="#000" size={18} className=" rotate-90" />
            </button>
          </>
        )}
      </div>
      <div className="flex justify-center gap-6 mt-10">
        <Button
          onClick={isShowAllImages}
          className="flex flex-col gap-2 items-center justify-center w-[82px] h-[102px] text-xs bg-transparent text-neutral-700 border rounded-md"
        >
          <Gallery size={32} color="#000" />
          همه تصویر
        </Button>

        {images.slice(0, 5).map((src, index) => (
          <Image
            key={index}
            src={src}
            width={800}
            height={800}
            alt="Thumbnail"
            className={`w-[82px] h-[102px] object-cover rounded-md cursor-pointer border-2 transition-all ${
              index === currentIndex ? "border-blue-500" : "border-transparent"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ModalImageSlider;
