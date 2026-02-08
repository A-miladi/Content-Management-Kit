"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import HeroImage from "../assets/images/HeroDesktop.png";
import HeroPhoneImage from "../assets/images/HeroPhone.png";
import ArrowDown from "@/components/ui/Icons/ArrowDown";

const HeroDataDesktop = [
  { src: HeroImage, alt: "desktop-classic" },
  { src: HeroImage, alt: "desktop-classic" },
  { src: HeroImage, alt: "desktop-classic" },
];

const HeroDataPhone = [
  { src: HeroPhoneImage, alt: "phone-classic" },
  { src: HeroPhoneImage, alt: "phone-classic" },
  { src: HeroPhoneImage, alt: "phone-classic" },
];

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  // Next Slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % HeroDataDesktop.length);
  };

  // Previous Slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? HeroDataDesktop.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="relative md:w-[90%] max-w-[1225px]">
      {/* Desktop Slider */}
      <div className="w-full overflow-hidden md:shadow-lg md:rounded-2xl hidden md:block">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {HeroDataDesktop.map((item, index) => (
            <div className="flex-[0_0_100%] min-w-0" key={index}>
              <Image src={item.src} alt={item.alt} className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full overflow-hidden shadow-lg md:rounded-2xl md:hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {HeroDataPhone.map((item, idx) => (
            <div className="flex-[0_0_100%] min-w-0" key={idx}>
              <Image src={item.src} alt={item.alt} className="w-full h-auto" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 absolute bottom-5 right-5">
        <button
          className="w-7 h-7 -rotate-90 flex items-center justify-center bg-neutral-100 rounded-md"
          onClick={prevSlide}
        >
          <ArrowDown color="black" />
        </button>
        <button
          className="w-7 h-7 rotate-90 flex items-center justify-center bg-neutral-100 rounded-md"
          onClick={nextSlide}
        >
          <ArrowDown color="black" />
        </button>
      </div>
    </div>
  );
}

export default Hero;
