"use client";
import Button from "@/components/ui/Button";
import BorderCover from "@/components/ui/Icons/BorderCover";
import Exit from "@/components/ui/Icons/Exit";
import Line from "@/components/ui/Icons/Line";
import Shop from "@/components/ui/Icons/Shop";
import Tick from "@/components/ui/Icons/Tick";
import Image from "next/image";

const SubscriptionsPro = [
  { type: " لورم ایپسوم متن ساختگی با تولید" },
  { type: " لورم ایپسوم متن ساختگی با تولید" },
  { type: " لورم ایپسوم متن ساختگی با تولید" },
  { type: " لورم ایپسوم متن ساختگی با تولید" },
  { type: " لورم ایپسوم متن ساختگی با تولید" },
];
const SubscriptionsFree = [
  { type: " لورم ایپسوم متن ساختگی با تولید" },
  { type: " لورم ایپسوم متن ساختگی با تولید" },
  { type: " لورم ایپسوم متن ساختگی با تولید" },
];
const Plans = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center gap-6 overflow-hidden bg-neutral-950 bg-background2 bg-cover max-md:pt-24 md:justify-center md:gap-14">
      <Button
        // onClick={() => router.push(PageUrls.webInfo)}
        className="absolute left-2 top-2 h-10 p-0.5 text-neutral-50 transition-all duration-200 hover:border-none"
      >
        <div className="flex h-full w-full items-center justify-center gap-1 rounded bg-state-200 px-2 text-xs">
          <p> بازگشت به صفحه قبل</p>
          <Exit color="#e7e7e7" size={18} />
        </div>
      </Button>
      <div className="relative flex h-14 w-[95%] items-center justify-center md:w-[32%]">
        <div className="bgGradient absolute bottom-2 flex h-full w-[95%] items-center justify-center rounded-xl from-primary-800 to-primary-500 p-1 md:left-2 md:w-full md:bg-gradient-to-t">
          <div className="h-full w-full rounded-lg bg-neutral-950" />
        </div>
        <div className="absolute flex h-full w-full items-center justify-center rounded-lg bg-state-200 text-xl font-medium text-neutral-50 shadow-sm shadow-black">
          شروع موفقیت با پلن‌های حرفه‌ای
        </div>
      </div>
      <main className="flex h-5/6 w-[95%] items-center justify-center gap-3 max-md:flex-col md:h-1/2 md:w-[90%] md:gap-5">
        <section className="relative flex h-full w-full items-center justify-center p-3 md:w-1/4">
          <BorderCover className="absolute -top-1 z-0 h-12 w-[70%] md:-top-3" />

          <div className="absolute flex h-[95%] w-[85%] flex-col items-center justify-start rounded-xl bg-state-200 px-3">
            <h2 className="flex h-[30%] w-full items-start justify-center pt-5 text-xl font-normal text-neutral-50">
              پلن حرفه ای
            </h2>
            <div className="absolute top-12 z-10 flex w-[110%] items-center justify-center">
              <Image
                src="/assets/image/FullCover.png"
                alt=""
                className="max-md:h-12 max-md:w-full"
                width={32}
                height={32}
              />
              <p className="absolute mt-2 text-xl font-light text-neutral-50 md:text-2xl">
                اشتراک یک ساله ۴۹۹ هزار تومان
              </p>
            </div>
            <div className="flex h-[57%] w-full flex-col items-start justify-start gap-1 px-1 pb-3 pt-1">
              {SubscriptionsPro?.map((item, index) => (
                <div
                  key={index}
                  className="flex h-6 w-full items-center justify-start gap-2 md:h-10"
                >
                  <Tick size={18} />
                  <p className="text-sm font-light text-neutral-50">
                    {item?.type}
                  </p>
                </div>
              ))}
            </div>
            <Button className="absolute bottom-2 h-10 w-[95%] gap-0.5 p-0">
              <Shop color="#e7e7e7" size={22} />
              <p className="text-xs font-light">خرید اشتراک</p>
            </Button>
          </div>
        </section>
        <section className="relative flex h-full w-full items-center justify-center p-3 md:w-1/4">
          <BorderCover className="absolute -top-1 z-0 h-12 w-[70%] md:-top-3" />
          <div className="absolute flex h-[95%] w-[85%] flex-col items-center justify-start rounded-xl bg-state-200 px-3">
            <h2 className="my-5 flex w-full items-start justify-center text-xl font-normal text-neutral-50">
              پلن رایگان
            </h2>
            <Line className="mb-3 w-[90%]" />
            <div className="flex h-[57%] w-full flex-col items-start justify-start gap-1">
              {SubscriptionsFree?.map((item, index) => (
                <div
                  key={index}
                  className="flex h-7 w-full items-center justify-start gap-2 md:h-10"
                >
                  <Tick size={18} />
                  <p className="text-sm font-light text-neutral-50">
                    {item?.type}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Plans;
