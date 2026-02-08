"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { colors } from "@/store/settings";
import ProductBox from "@/templates/classic/sections/product/ProductBox";
import React, { useRef, useState } from "react";

const mockData = [
  {
    image: "",
    title: "گوشی اپل مدل iPhone 16 ",
    description: "ظرفیت 256 گیگابایت رم 8 گیگابایت",
    price: "63٬500٬000 ",
    discount: "159,000 ",
    percent: "6",
  },
  {
    image: "",
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    price: "67٬799٬000  ",
    discount: "69,990,000  ",
    percent: "4",
  },
  {
    image: "",
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: "42,999,000 ",
    discount: "41٬710٬000 ",
    percent: "3",
  },
  {
    image: "",
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: "79٬500٬000 ",
    discount: "199,000 ",
    percent: "7",
  },
  {
    image: "",
    title: "گوشی سامسونگ Galaxy S24",
    description: "ظرفیت 128 گیگابایت رم 8 گیگابایت",
    price: "45٬799٬000  ",
    discount: "50,990,000  ",
    percent: "5",
  },
  {
    image: "",
    title: "گوشی  اپل مدل iPhone 13 ",
    description: "ظرفیت 128 گیگابایت رم 4 گیگابایت",
    price: "42,999,000 ",
    discount: "41٬710٬000 ",
    percent: "3",
  },
  {
    image: "",
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: "79٬500٬000 ",
    discount: "199,000 ",
    percent: "7",
  },
  {
    image: "",
    title: "گوشی سامسونگ Galaxy S24",
    description: "ظرفیت 128 گیگابایت رم 8 گیگابایت",
    price: "45٬799٬000  ",
    discount: "50,990,000  ",
    percent: "5",
  },
];

function RelatedProduct() {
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
    <section className="w-full flex items-center justify-center bg-[#FBFBFB] mt-[88px]">
      <div className="w-full max-w-[1225px] md:px-14 px-2 py-8 flex flex-col items-center justify-center gap-4 relative">
       
        <div className="w-full flex items-center justify-between">
          <div
            style={{ borderColor: colors.primary }}
            className="md:border-r-4 h-10 flex items-center text-sm md:text-2xl font-bold pr-2 gap-2"
          >
            <p className="font-bold text-[24px] text-neutral-950">کالا های مشابه</p>
          </div>
          <button
            style={{ color: colors.secondary }}
            className="flex gap-1 items-center"
          >
            <p className="text-sm md:text-xl md:font-bold">مشاهده همه</p>
            <ArrowDown className="rotate-90" color="currentColor" size={25} />
          </button>
        </div>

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
          {mockData.map((item, index) => (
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

export default RelatedProduct;
