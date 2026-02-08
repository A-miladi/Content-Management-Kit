import { colors } from "@/store/settings";
import Image from "next/image";
import React from "react";

function Single() {
  return (
    <div className="w-full flex flex-col">
      <div className="w-full flex flex-col gap-2 lg:gap-0 lg:flex-row justify-between lg:items-center">
        <h1
          style={{ color: colors.secondary }}
          className="font-normal text-sm lg:font-bold lg:text-2xl"
        >
          بررسی دلایل عدم نمایش نوتیفیکیشن در ساعت هوشمند
        </h1>
        <p className="text-[10px] font-normal md:text-base lg:font-bold text-neutral-400">
          1403/12/16
        </p>
      </div>
      <Image
        alt=""
        width={800}
        height={800}
        src={"/assets/image/mockBlog.png"}
        className="mt-6 rounded-xl"
      />
      <p className="font-normal text-xs leading-6 text-justify lg:text-xl text-neutral-600 mt-4 lg:mt-8">
        تصور کنید در حال قدم‌ زدن در خیابان هستید ، ناگهان صـدای زنگ نوتیفیکیشن
        ساعتتان به گوش می‌رسد ؛ با اشتیاق به صفحه‌نمایش نگاه می‌کنید، اما هیچ
        خبری نیست! این اتفاق می‌تواند بسیار آزاردهنده باشد،مخصوصا زمانی‌که منتظر
        پیام یا اعلان مهمی هستید.اما نگران نباشید!در این‌مقاله به‌بررسی دلایل
        عدم نمایش نوتیفیکیشن در ساعت هوشمند و راه‌حل‌های آن می‌پردازیم.
      </p>

      <div className="w-full flex flex-col lg:gap-4 mt-4 lg:mt-8">
        <h3 style={{ color: colors.secondary }} className="font-normal lg:font-bold text-sm lg:text-xl">
          بررسی وضعیت بلوتوث
        </h3>

        <p className="font-normal text-xs leading-6 text-justify lg:text-xl text-neutral-600 mt-2 lg:mt-8">
        تصور کنید در حال قدم‌ زدن در خیابان هستید ، ناگهان صـدای زنگ نوتیفیکیشن
        ساعتتان به گوش می‌رسد ؛ با اشتیاق به صفحه‌نمایش نگاه می‌کنید، اما هیچ
        خبری نیست! این اتفاق می‌تواند بسیار آزاردهنده باشد،مخصوصا زمانی‌که منتظر
        پیام یا اعلان مهمی هستید.اما نگران نباشید!در این‌مقاله به‌بررسی دلایل
        عدم نمایش نوتیفیکیشن در ساعت هوشمند و راه‌حل‌های آن می‌پردازیم.
      </p>
      </div>
    </div>
  );
}

export default Single;
