import React from "react";
import whyUsImage from "../assets/image/Whyus.png";
import whyUsTopFrame from "../assets/image/Frame_Why Us.svg";
import Image from "next/image";
import { colors } from "@/store/settings";

function WHY_US() {
  return (
    <section className=" w-full rounded-[40px] mb-[98px] relative ">
      <div className="w-full absolute -top-2 lg:-top-16">
        <div className="bg-slate absolute top-[20%] md:top-[40%]  w-full left-1/2 transform -translate-x-1/2">
          <h2 style={{color:colors.textColor}} className="text-xs font-bold lg:font-semibold lg:text-xl xl:text-[24px]">
            اعتماد، کیفیت و تنوع ؛
            <span className="text-[#A10707]">
              چرا ما بهترین انتخاب برای شما هستیم
            </span>
          </h2>
        </div>
        <Image
          src={whyUsTopFrame}
          alt=""
          width={800}
          height={800}
          className="w-full"
        />
      </div>
      <Image
        alt="whyUs"
        src={whyUsImage}
        width={400}
        height={400}
        className="w-full h-[229px] lg:h-[533px] "
      />
      <div className="w-[90%] lg:w-auto px-2 py-3 lg:py-10 lg:px-[45px] flex flex-col items-center gap-3 lg:gap-5 absolute -bottom-[15%] md:-bottom-[5%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-60 border border-white lg:border-none">
        <h6 style={{color:colors.textColor}} className="text-xs font-normal lg:text-lg xl:text-2xl lg:font-medium text-center">
          در رویال، کیفیت و رضایت مشتری اولویت ماست. با استفاده از بهترین مواد
          اولیه و استانداردهای جهانی، محصولاتی ارائه می‌دهیم که زیبایی و مراقبت
          را به بهترین شکل ممکن برای شما به ارمغان می‌آورند. اعتماد شما سرمایه
          ماست، به همین دلیل پشتیبانی تخصصی، تضمین اصالت کالا و ارسال سریع را در
          اولویت قرار داده‌ایم تا خریدی مطمئن و لذت‌بخش را تجربه کنید
        </h6>
      </div>
    </section>
  );
}

export default WHY_US;
