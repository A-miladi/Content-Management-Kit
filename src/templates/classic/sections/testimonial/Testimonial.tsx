"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { useRef } from "react";
import TestimonialBox from "./TestimonialBox";
import { colors } from "@/store/settings";

const TestimonialData = [
  {
    title: "حمید اعتمادی",
    description:
      "تنوع محصولات و قیمت‌ها خیلی خوبه. پشتیبانی خیلی سریع به سوالاتم پاسخ داد و راهنمایی‌های خوبی کرد. ",
  },
  {
    title: "مجید رضوی",
    description:
      "لپ‌تاپی که خریدم کیفیت عالی و قیمت مناسبی داشت. از بسته‌بندی و ارسال سریع خیلی راضی بودم. با خیال راحت خریدتون رو انجام بدید!",
  },
  {
    title: "فرشاد محمدی",
    description:
      "گوشی موبایلم خیلی سریع و سالم به دستم رسید. همه چیز دقیقاً مثل توضیحات سایت بود. بی‌صبرانه منتظر محصولات جدید هستم!",
  },
  {
    title: "حمید اعتمادی",
    description:
      "تنوع محصولات و قیمت‌ها خیلی خوبه. پشتیبانی خیلی سریع به سوالاتم پاسخ داد و راهنمایی‌های خوبی کرد. ",
  },
  {
    title: "مجید رضوی",
    description:
      "لپ‌تاپی که خریدم کیفیت عالی و قیمت مناسبی داشت. از بسته‌بندی و ارسال سریع خیلی راضی بودم. با خیال راحت خریدتون رو انجام بدید!",
  },
  {
    title: "فرشاد محمدی",
    description:
      "گوشی موبایلم خیلی سریع و سالم به دستم رسید. همه چیز دقیقاً مثل توضیحات سایت بود. بی‌صبرانه منتظر محصولات جدید هستم!",
  },
];
function Testimonial() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollNext = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 300;
    }
  };

  const scrollPrev = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 300;
    }
  };
  return (
    <section className="w-[90%] max-w-[1225px] flex flex-col items-center justify-center gap-6 mt-6 relative">
      <div className="h-10 flex items-center text-lg md:text-[26px] font-bold pr-2 gap-1">
        <p>از زبان خریداران: </p>
        <p style={{ color: colors.secondary }}>
          چرا ما انتخاب اول مشتریان هستیم
        </p>
      </div>
      <div className=" w-[97%] flex items-center justify-center md:justify-start">
        <div
          className="flex w-full md:px-0 pr-5 overflow-x-scroll scroll-smooth hide-scrollbar"
          ref={sliderRef}
        >
          {TestimonialData.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[95%] md:w-[32%] py-8 px-2 md:px-4"
            >
              <TestimonialBox
                title={item.title}
                description={item.description}
              />
            </div>
          ))}
        </div>
        <button
          onClick={scrollPrev}
          className="absolute rotate-90 left-0 bg-white text-white w-10 h-10 flex items-center justify-center rounded-xl shadow-lg z-20"
        >
          <ArrowDown color="black" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-1 bg-white -rotate-90 text-white w-10 h-10 flex items-center justify-center rounded-xl shadow-lg z-20"
        >
          <ArrowDown color="black" />
        </button>
      </div>
      <button
        style={{ backgroundColor: colors.primary }}
        className="px-4 h-10 flex items-center justify-center rounded-lg text-white text-sm gap-2"
      >
        <p>مشاهده همه</p>
        <ArrowDown color="currentColor" className="rotate-90" size={22} />
      </button>
    </section>
  );
}

export default Testimonial;
