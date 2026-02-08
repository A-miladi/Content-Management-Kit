"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Image from "next/image";
import { useRef, useState } from "react";
import Iphone13 from "../../assets/images/iphone13.png";
import Iphone16 from "../../assets/images/iphone16.png";
import ProductImage from "../../assets/images/productOff.png";
import S24 from "../../assets/images/S24.png";
import ProductBox from "./ProductBox";

const productData = [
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
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: "79٬500٬000 ",
    discount: "199,000 ",
    percent: "7",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24",
    description: "ظرفیت 128 گیگابایت رم 8 گیگابایت",
    price: "45٬799٬000  ",
    discount: "50,990,000  ",
    percent: "5",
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
    image: Iphone16,
    title: "گوشی اپل مدل iPhone 16 Pro",
    description: "ظرفیت 512 گیگابایت رم 8 گیگابایت",
    price: "79٬500٬000 ",
    discount: "199,000 ",
    percent: "7",
  },
  {
    image: S24,
    title: "گوشی سامسونگ Galaxy S24",
    description: "ظرفیت 128 گیگابایت رم 8 گیگابایت",
    price: "45٬799٬000  ",
    discount: "50,990,000  ",
    percent: "5",
  },
];

function Product() {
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
    const walk = (x - startX) * 3; // Adjust scroll speed
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  // Scroll buttons

  const scrollNext = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft += 400;
  };

  const scrollPrev = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft -= 400;
  };
  return (
    <div className="w-[90%] max-w-[1225px]  flex flex-col md:flex-row items-start md:items-center md:justify-between gap-4 relative md:pl-2">
      {/* Left Image */}
      <div className="w-1/4 py-2 md:flex items-center justify-center hidden">
        <Image
          src={ProductImage}
          alt="Classic"
          style={{ height: "90%", maxHeight: 377 }}
          className="min-w-[266px] rounded-tl-[80px] rounded-br-[80px] rounded-tr-[24px] rounded-bl-[24px]"
        />
      </div>

      {/* Mobile Header */}
      <div className="w-full h-16 md:hidden rounded-bl-lg rounded-br-3xl rounded-tr-lg rounded-tl-3xl flex items-center justify-between px-4 bg-[#FF5F15]">
        <p className="text-lg font-medium text-white">تخفیفی ویژه</p>
        <button className="flex gap-2">
          <p className="text-white text-sm">مشاهده همه</p>
          <ArrowDown className="rotate-90" color="white" size={22} />
        </button>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        onMouseDown={startDrag}
        onMouseMove={onDrag}
        onMouseLeave={stopDrag}
        onMouseUp={stopDrag}
        className={`md:w-[70%] w-full overflow-x-scroll py-4 flex items-center gap-2 scroll-smooth select-none relative scrollbar-hide ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          whiteSpace: "nowrap",
        }}
      >
        {productData.map((item, index) => (
          <div key={index} className="flex-shrink-0 w-[90%] md:w-[32.5%] px-2">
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
      <div className="md:flex absolute hidden w-[71%] justify-between z-20 left-0">
        <button
          className="w-7 h-7 -rotate-90 flex items-center justify-center bg-neutral-100 rounded-md"
          onClick={scrollNext}
        >
          <ArrowDown color="black" />
        </button>
        <button
          className="w-7 h-7 rotate-90 flex items-center justify-center bg-neutral-100 rounded-md"
          onClick={scrollPrev}
        >
          <ArrowDown color="black" />
        </button>
      </div>
    </div>
  );
}

export default Product;
