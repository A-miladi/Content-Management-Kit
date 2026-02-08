import React from "react";
import Bus from "../assets/icons/bus.svg";
import Gem from "../assets/icons/gem.svg";
import Ticket from "../assets/icons/tiket.svg";
import Buy from "../assets/icons/buy.svg";
import Image from "next/image";
import { colors } from "@/store/settings";

const ServicesData = [
  {
    title: "ارسال به سراسر کشور",
    description:
      "محصولات ما را در هر نقطه‌ای از ایران به سرعت و اطمینان دریافت کنید.",
    icon: Bus,
  },
  {
    title: "کیفیت برتر",
    description:
      "کیفیت بی‌نظیر محصولات ما، تجربه‌ای متفاوت از خرید را برای شما به ارمغان می‌آورد.",
    icon: Gem,
  },
  {
    title: "پرداخت امن",
    description:
      "با استفاده از درگاه‌های پرداخت معتبر، خریدی بی‌دغدغه را تجربه کنید.",
    icon: Ticket,
  },
  {
    title: "امکان خرید حضوری",
    description:
      "با حضور در فروشگاه، از نزدیک محصولات را بررسی کرده و با اطمینان کامل خرید خود را انجام دهید.",
    icon: Buy,
  },
];
function OurServices() {
  return (
    <div className="w-[90%] max-w-[1225px] gap-12 flex flex-col items-center justify-center py-2">
      <div className="w-full flex items-center justify-center gap-2 text-2xl font-bold">
        <p>خدماتی متفاوت، برای</p>
        <p style={{ color: colors.secondary }}>تجربه‌ای منحصر به فرد</p>
      </div>

      <div className="flex w-full h-full items-center justify-center gap-12 md:gap-8 max-md:flex-col">
        {ServicesData.map((i, idx) => (
          <div
            key={idx}
            className="w-[80%] h-72 md:w-1/4 bg-[#F6F8F9] rounded-2xl shadow-lg pt-16 px-3 flex items-center justify-between flex-col relative"
          >
            <div className="w-full flex justify-between absolute -top-5 px-8">
              <div
                style={{
                  width: 28,
                  height: 48,
                  backgroundColor: colors.primary,
                  borderRadius: 6,
                }}
              />
              <div
                style={{
                  width: 28,
                  height: 48,
                  backgroundColor: colors.primary,
                  borderRadius: 6,
                }}
              />
            </div>
            <h1 className="text-sm font-bold">{i.title}</h1>
            <p className="text-[#4F4F4F] text-sm">{i.description}</p>
            <div
              style={{ backgroundColor: colors.primary }}
              className="w-1/2 md:w-[60%] h-1/3 rounded-t-full flex items-center justify-center pt-2"
            >
              <Image src={i.icon} alt={i.title} width={50} height={50} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OurServices;
