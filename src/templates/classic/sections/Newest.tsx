"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { useRef, useState } from "react";
import ProductBox from "./product/ProductBox";
import Iphone13 from "../assets/images/iphone13.png";
import Iphone16 from "../assets/images/iphone16.png";
import S24 from "../assets/images/S24.png";
import { colors } from "@/store/settings";

const MustSellData = [
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: "63٬500٬000 ",
    discount: "159,000 ",
    percent: "6",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: "67٬799٬000  ",
    discount: "69,990,000  ",
    percent: "4",
  },
  {
    image: Iphone13,
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: "42,999,000 ",
    discount: "41٬710٬000 ",
    percent: "3",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: "63٬500٬000 ",
    discount: "159,000 ",
    percent: "6",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: "67٬799٬000  ",
    discount: "69,990,000  ",
    percent: "4",
  },
  {
    image: Iphone13,
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: "42,999,000 ",
    discount: "41٬710٬000 ",
    percent: "3",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: "67٬799٬000  ",
    discount: "69,990,000  ",
    percent: "4",
  },
  {
    image: Iphone13,
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: "42,999,000 ",
    discount: "41٬710٬000 ",
    percent: "3",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: "63٬500٬000 ",
    discount: "159,000 ",
    percent: "6",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: "67٬799٬000  ",
    discount: "69,990,000  ",
    percent: "4",
  },
];

function Newest() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDrag = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const onDrag = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.clientX;
    const walk = (x - startX) * 3; // Adjust speed
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  const scrollNext = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft += 400;
  };

  const scrollPrev = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft -= 400;
  };

  return (
    <section className="w-full flex items-center justify-center bg-[#FBFBFB]">
      <div className="w-full px-2 max-w-[1225px] md:px-14 my-8 py-8 md:h-[60%] flex flex-col items-center justify-center gap-4 relative">
        {/* Header */}
        <div className="w-full flex items-center justify-between">
          <div className="md:border-r-4 h-10 border-[#1373CF] flex items-center text-sm md:text-2xl font-bold pr-2 gap-2">
            <p>جدیدترین</p>
            <p style={{ color: colors.secondary }}>محصولات ما</p>
          </div>
          <button
            style={{ color: colors.secondary }}
            className="flex gap-1 items-center"
          >
            <p className=" text-sm md:text-xl md:font-bold">مشاهده همه</p>
            <ArrowDown className="rotate-90" color="currentColor" size={25} />
          </button>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          onMouseDown={startDrag}
          onMouseMove={onDrag}
          onMouseLeave={stopDrag}
          onMouseUp={stopDrag}
          className={`w-full overflow-x-scroll flex items-center py-4 gap-2 scroll-smooth select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            whiteSpace: "nowrap",
          }}
        >
          {MustSellData.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[90%] md:w-[32.5%] px-2"
            >
              <ProductBox
                image={item.image}
                title={item.title}
                description={item.description}
                percentDiscount={item.percent}
                price={item.price}
                discount={item.discount}
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="md:flex absolute hidden w-[92%] justify-between z-20">
          <button
            className="w-10 h-10 -rotate-90 flex items-center justify-center bg-white shadow-lg rounded-md"
            onClick={scrollNext}
          >
            <ArrowDown color="black" size={22} />
          </button>
          <button
            className="w-10 h-10 rotate-90 flex items-center justify-center bg-white shadow-lg rounded-md"
            onClick={scrollPrev}
          >
            <ArrowDown color="black" size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newest;
