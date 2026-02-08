import BlogBox from "@/templates/classic/sections/blog/BlogBox";
import React from "react";

const mockBlogData = [
  {
    id: 1,
    title: "مقایسه هدفون‌های بی ‌سیم",
    description:
      "سه هدفون بی سیم برتر سال 2024 با کیفیت صدا، قابلیت حذف نویز پیشرفته، و طراحی ...",
    image: "/assets/image/mockBlog.png",
  },
  {
    id: 2,
    title: "بهترین گوشی در سال 2024",
    description:
      "بهترین گوشی سال 2024 ترکیبی از طراحی خیره‌کننده، سخت‌افزار قدرتمند، و ویژگی‌های نوآورانه است که ...",
    image: "/assets/image/mockBlog.png",
  },
  {
    id: 3,
    title: "چگونه بهترین تبلت برای کار و سرگرمی انتخاب کنیم؟",
    description:
      "برای انتخاب بهترین تبلت برای کار و سرگرمی، به عواملی مانند قدرت پردازنده، کیفیت نمایشگر و ...",
    image: "/assets/image/mockBlog.png",
  },
  {
    id: 4,
    title: "مقایسه هدفون‌های بی ‌سیم",
    description:
      "سه هدفون بی سیم برتر سال 2024 با کیفیت صدا، قابلیت حذف نویز پیشرفته، و طراحی ...",
    image: "/assets/image/mockBlog.png",
  },
  {
    id: 5,
    title: "بهترین گوشی در سال 2024",
    description:
      "بهترین گوشی سال 2024 ترکیبی از طراحی خیره‌کننده، سخت‌افزار قدرتمند، و ویژگی‌های نوآورانه است که ...",
    image: "/assets/image/mockBlog.png",
  },
  {
    id: 6,
    title: "چگونه بهترین تبلت برای کار و سرگرمی انتخاب کنیم؟",
    description:
      "برای انتخاب بهترین تبلت برای کار و سرگرمی، به عواملی مانند قدرت پردازنده، کیفیت نمایشگر و ...",
    image: "/assets/image/mockBlog.png",
  },
];

function BLog() {
  return (
    <div className="w-full max-w-[1225px] m-auto px-5 xl:px-0 flex flex-wrap  py-8">
      <div className="w-full flex flex-col gap-4">
        <h1 className="font-bold text-2xl">وبلاگ‌های ما</h1>
        <p className="text-sm font-normal text-neutral-400">فروشگاه دیجی‌لند</p>
      </div>

      <div className="w-full flex flex-wrap justify-center gap-8 xl:gap-10 mt-4 bg-slate-100">
        {mockBlogData.map((item, idx) => (
          <div  key={idx} className="w-[377px]">
            <BlogBox
              image={item?.image}
              title={item?.title}
              description={item?.description}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default BLog;
