"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { useRef, useState } from "react";
import BlogBox from "./BlogBox";
import Blog1 from "../../assets/images/blog1.png";
import Blog2 from "../../assets/images/blog2.png";
import Blog3 from "../../assets/images/blog3.png";
import { colors } from "@/store/settings";

const BlogData = [
  {
    title: "مقایسه هدفون‌های بی ‌سیم",
    description:
      "سه هدفون بی سیم برتر سال 2024 با کیفیت صدا قابلیت حذف نویز پیشرفته، و طراحی ... ",
    image: Blog1,
  },
  {
    title: "بهترین گوشی در سال 2024",
    description:
      "بهترین گوشی سال 2024 ترکیبی از طراحی خیره کننده، سخ افزار قدرتمند،و ویژگی‌های نوآورانه است که ...",
    image: Blog2,
  },
  {
    title: "چگونه بهترین تبلت برای کار و سرگرمی انتخاب کنیم؟",
    description:
      "برای انتخاب بهترین تبلت برای کار و سرگرمی، به عواملی مانن قدرت پردازنده، کیفیت نمایشگر و ...",
    image: Blog3,
  },
  {
    title: "مقایسه هدفون‌های بی ‌سیم",
    description:
      "سه هدفون بی سیم برتر سال 2024 با کیفیت صدا قابلیت حذف نویز پیشرفته، و طراحی ... ",
    image: Blog1,
  },
  {
    title: "بهترین گوشی در سال 2024",
    description:
      "بهترین گوشی سال 2024 ترکیبی از طراحی خیره کننده، سخ افزار قدرتمند،و ویژگی‌های نوآورانه است که ...",
    image: Blog2,
  },
  {
    title: "چگونه بهترین تبلت برای کار و سرگرمی انتخاب کنیم؟",
    description:
      "برای انتخاب بهترین تبلت برای کار و سرگرمی، به عواملی مانن قدرت پردازنده، کیفیت نمایشگر و ...",
    image: Blog3,
  },
];

function Blog() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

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
    const walk = (x - startX) * 10;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  const scrollNext = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft += 420;
  };

  const scrollPrev = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft -= 420;
  };

  return (
    <div className="w-[90%] items-center justify-center max-w-[1225px] flex flex-col gap-8 mt-5">
      <div className="w-full flex items-center justify-between">
        <div
          style={{ borderColor: colors.primary }}
          className="md:border-r-4 h-10 flex items-center text-lg md:text-[26px] font-bold pr-2 gap-1"
        >
          <p>یک قدم جلوتر</p>
          <p style={{ color: colors.secondary }}>با بلاگ ما !</p>
        </div>
        <div className="flex gap-2 items-center justify-center">
          <button
            onClick={scrollNext}
            className="w-12 h-12 rounded-2xl -rotate-90 flex items-center justify-center border-2"
            style={{ borderColor: colors.primary }}
          >
            <ArrowDown color={colors.primary} size={22} />
          </button>
          <button
            onClick={scrollPrev}
            className="w-12 h-12 rotate-90 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: colors.primary }}
          >
            <ArrowDown color="#fff" size={22} />
          </button>
        </div>
      </div>
      <div
        ref={sliderRef}
        onMouseDown={startDrag}
        onMouseMove={onDrag}
        onMouseLeave={stopDrag}
        onMouseUp={stopDrag}
        className={`w-full flex items-center justify-start overflow-x-scroll md:gap-6 gap-8 scroll-smooth hide-scrollbar cursor-${isDragging ? "grabbing" : "grab"} select-none`}
      >
        {BlogData?.map((i, index) => (
          <div
            className="flex-shrink-0 w-full md:w-[32.5%] py-2 md:py-0 px-2 md:px-0"
            key={index}
          >
            <BlogBox
              image={i.image}
              title={i.title}
              description={i.description}
            />
          </div>
        ))}
      </div>
      <button
        style={{ backgroundColor: colors.primary }}
        className="px-4 h-10 flex items-center justify-center rounded-lg text-white text-sm gap-2"
      >
        <p>مشاهده همه</p>
        <ArrowDown color="currentColor" className="rotate-90" size={22} />
      </button>
    </div>
  );
}

export default Blog;

