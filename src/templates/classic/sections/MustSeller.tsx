"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { useRef, useState } from "react";
import Iphone13 from "../assets/images/iphone13.png";
import Iphone16 from "../assets/images/iphone16.png";
import S24 from "../assets/images/S24.png";
import ProductBox from "./product/ProductBox";
import { colors } from "@/store/settings";
import toPersianDigits from "@/utils/toPersianDigits";

export const MustSellData = [
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: 63500000,
    discount: 159000,
    percent: "6",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: 67799000,
    discount: 69990000,
    percent: "4",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone13,
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: 42999000,
    discount: 41710000,
    percent: "3",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: 79500000,
    discount: 199000,
    percent: "7",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: 63500000,
    discount: 159000,
    percent: "6",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: 67799000,
    discount: 69990000,
    percent: "4",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone13,
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: 42999000,
    discount: 41710000,
    percent: "3",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: 79500000,
    discount: 199000,
    percent: "7",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: 63500000,
    discount: 159000,
    percent: "6",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: 67799000,
    discount: 69990000,
    percent: "4",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone13,
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: 42999000,
    discount: 41710000,
    percent: "3",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
  {
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: 79500000,
    discount: 199000,
    percent: "7",
    color: "#e7e7e7",
    colorName: "سفید نقره ای تیتانیوم",
    guarantee: "18 ماه گارانتی شرکتی",
  },
];

function MustSeller() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Dragging functionality
  const startDrag = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const onDrag = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 3;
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
      <div className="w-full max-w-[1225px] md:px-14 px-2 my-8 py-8 flex flex-col items-center justify-center gap-4 relative">
        {/* Header */}
        <div className="w-full flex items-center justify-between">
          <div
            style={{ borderColor: colors.primary }}
            className="md:border-r-4 h-10 flex items-center text-sm md:text-2xl font-bold pr-2 gap-2"
          >
            <p>پرفروش ترین</p>
            <p style={{ color: colors.secondary }}>محصولات ما</p>
          </div>
          <button
            style={{ color: colors.secondary }}
            className="flex gap-1 items-center"
          >
            <p className="text-sm md:text-xl md:font-bold">مشاهده همه</p>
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
                price={toPersianDigits(item.price.toString())}
                discount={toPersianDigits(item.discount.toString())}
              />
            </div>
          ))}
        </div>

        {/* Buttons (Kept as requested) */}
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

export default MustSeller;
