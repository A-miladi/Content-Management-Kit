import MostViewedBlogCard from "@/screens/MostViewedBlogCard";
import Single from "@/screens/singleBlog";
import React from "react";

const mostViewedBlogData = [
  {
    id: 1,
    title: "مقایسه هدفون‌های بی ‌سیم",
    description:
      "سه هدفون بی سیم برتر سال 2024 با کیفیت صدا، قابلیت حذف نویز پیشرفته، و طراحی ...",
    image: "/assets/image/mockBlog.png",
    date: "2024-03-01",
  },
  {
    id: 2,
    title: "بهترین گوشی در سال 2024",
    description:
      "بهترین گوشی سال 2024 ترکیبی از طراحی خیره‌کننده، سخت‌افزار قدرتمند، و ویژگی‌های نوآورانه است که ...",
    image: "/assets/image/mockBlog.png",
    date: "2024-02-28",
  },
  {
    id: 3,
    title: "چگونه بهترین تبلت برای کار و سرگرمی انتخاب کنیم؟",
    description:
      "برای انتخاب بهترین تبلت برای کار و سرگرمی، به عواملی مانند قدرت پردازنده، کیفیت نمایشگر و ...",
    image: "/assets/image/mockBlog.png",
    date: "2024-02-25",
  },
  {
    id: 4,
    title: "مقایسه هدفون‌های بی ‌سیم",
    description:
      "سه هدفون بی سیم برتر سال 2024 با کیفیت صدا، قابلیت حذف نویز پیشرفته، و طراحی ...",
    image: "/assets/image/mockBlog.png",
    date: "2024-02-20",
  },
  {
    id: 5,
    title: "بهترین گوشی در سال 2024",
    description:
      "بهترین گوشی سال 2024 ترکیبی از طراحی خیره‌کننده، سخت‌افزار قدرتمند، و ویژگی‌های نوآورانه است که ...",
    image: "/assets/image/mockBlog.png",
    date: "2024-02-18",
  },
  {
    id: 6,
    title: "چگونه بهترین تبلت برای کار و سرگرمی انتخاب کنیم؟",
    description:
      "برای انتخاب بهترین تبلت برای کار و سرگرمی، به عواملی مانند قدرت پردازنده، کیفیت نمایشگر و ...",
    image: "/assets/image/mockBlog.png",
    date: "2024-02-15",
  },
];

function SingleBlog() {
  return (
    <div className="w-full flex flex-col lg:flex-row max-w-[1225px] px-5 xl:px-0 m-auto gap-5 mt-8">
      <div className="w-full flex flex-1  border rounded-2xl p-6">
        <Single />
      </div>
      <div className="w-full lg:w-2/6 gap-3 lg:gap-0 lg:border  flex lg:flex-col overflow-x-auto rounded-2xl py-2 lg:py-0  px-4">
        {mostViewedBlogData.map((item, idx) => (
          <MostViewedBlogCard
            key={idx}
            image={item.image}
            title={item.title}
            date={item.date}
          />
        ))}
      </div>
    </div>
  );
}

export default SingleBlog;
