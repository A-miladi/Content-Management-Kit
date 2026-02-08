import React from "react";
import Shop from "../assets/images/Shop.png";
import ShopPhone from "../assets/images/ShopP.png";
import ShopLaptop from "../assets/images/ShopL.png";
import Image from "next/image";
import { colors } from "@/store/settings";
const WhyUsData = [
  {
    id: "۱",
    title: "تنوع گسترده محصولات",
    description:
      "فروشگاهی با مجموعه‌ای کامل و به‌روز از محصولات متنوع، مناسب برای هر سلیقه و نیاز.",
  },
  {
    id: "۲",
    title: "کیفیت تضمین‌شده",
    description:
      "تمام محصولات ما از برندهای معتبر با کیفیت بالا عرضه می‌شوند و تضمین اصالت دارند.",
  },
  {
    id: "۳",
    title: "قیمت‌های رقابتی و شفاف",
    description:
      "ارائه بهترین قیمت‌ها بدون هیچ هزینه پنهان، با تخفیف‌های ویژه برای مشتریان وفادار.",
  },
  {
    id: "۴",
    title: "پشتیبانی 24 ساعته",
    description:
      "تیم پشتیبانی ما همیشه آماده پاسخگویی به سوالات و ارائه راهنمایی در به شما می‌باشد.",
  },
];
function WhyUs() {
  return (
    <main className="md:w-[90%] flex items-center justify-between max-w-[1225px] pt-14 max-md:flex-col-reverse">
      <section className="md:w-1/2 h-full flex flex-col items-center md:items-start justify-start gap-6 md:gap-8">
        <div className="md:border-r-4 h-10 border-[#1373CF] flex items-center text-lg md:text-[26px] font-bold pr-2 gap-1">
          <p>۴ دلیل برای خرید از</p>
          <p style={{ color: colors.secondary }}>فروشگاه لوازم دیجیتال ما</p>
        </div>
        <p className="text-justify text-sm md:text-xl text-[#4F4F4F] w-5/6">
          فروشگاه ما با ارائه تنوع گسترده‌ای از لوازم دیجیتال باکیفیت و قیمت‌های
          رقابتی، تجربه‌ای مطمئن و لذت‌بخش از خرید را برای شما فراهم می‌کند.
        </p>
        <div className="w-5/6 flex flex-col gap-4 md:gap-6">
          {WhyUsData.map((i, idx) => (
            <div
              key={idx}
              className="flex w-full max-md:flex-col items-start justify-between md:items-center gap-2 md:gap-4"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: colors.secondary }}
                  className="md:w-16 md:h-16 w-8 h-8 rounded-full text-white flex items-center justify-center text-sm md:text-2xl font-bold"
                >
                  {i.id}
                </span>
                <h2 className="text-lg font-medium md:hidden">{i.title}</h2>
              </div>

              <div className="md:w-5/6 w-full h-16 flex flex-col items-start gap-1">
                <h2 className="text-lg font-medium hidden md:flex">
                  {i.title}
                </h2>
                <p className="text-justify text-sm text-[#4F4F4F]">
                  {i.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="w-[95%] md:w-1/2 h-full flex items-center relative justify-center mb-14 md:mb-0">
        <Image src={Shop} alt="Classic" className="w-[80%] h-[85%] py-10" />

        <Image
          src={ShopPhone}
          alt="Classic"
          className="absolute max-md:bottom-[80%] md:top-0 left-0 w-28 h-auto md:w-36"
        />

        <Image
          src={ShopLaptop}
          alt="Classic"
          className="absolute max-md:top-[70%] md:bottom-0 right-0 w-32 h-auto md:w-48"
        />
      </section>
    </main>
  );
}

export default WhyUs;
