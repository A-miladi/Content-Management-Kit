"use client";
import Button from "@/components/ui/Button";
import UserCommentCard from "@/components/UserCommentCard";
import { colors } from "@/store/settings";
import { IComment } from "@/types/product";
import { FC, useEffect, useState } from "react";
import ProductReview from "../ProductReview";
import ReviewSummary from "../ReviewSummary";

const specifications = [
  {
    name: "مدل",
    value: "Galaxy S23",
  },
  {
    name: "سال تولید",
    value: "2023",
  },
  {
    name: "اندازه صفحه نمایش",
    value: "6.1 اینچ",
  },
  {
    name: "رزولوشن صفحه نمایش",
    value: "2340x1080 پیکسل",
  },
  {
    name: "پردازنده",
    value: "Snapdragon 8 Gen 2",
  },
  {
    name: "رم (RAM)",
    value: "8 گیگابایت",
  },
  {
    name: "حافظه داخلی",
    value: "128 گیگابایت",
  },
  {
    name: "باتری",
    value: "3900 میلی‌آمپر ساعت",
  },
  {
    name: "دوربین اصلی",
    value: "50 مگاپیکسل",
  },
  {
    name: "دوربین سلفی",
    value: "12 مگاپیکسل",
  },
  {
    name: "سیستم عامل",
    value: "Android 13",
  },
  {
    name: "وزن",
    value: "168 گرم",
  },
  {
    name: "رنگ‌ها",
    value: "مشکی، سفید، بنفش",
  },
];

const review = [
  "این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.این سامسونگ گلکسی جدید با نمایشگری ۶٫۸ اینچی مشابه با نسل قبلی راهی بازار شده ولی بهبودهای خوبی را نیز شاهد هستیم. لبه‌های پنل حالا کاملا تخت شده و حاشیه‌ها به صورت متقارن در اطراف نمایشگر دیده می‌شود. این تغییر هم مشکل نصب گلس را برطرف می‌کند و هم مقاومت بالاتری را برای پنل به ارمغان می‌آورد، به‌علاوه که نوشتن و کار کردن با قلم نیز ساده‌تر می‌شود.",
];

const comments: IComment[] = [
  {
    firstName: "علی",
    lastName: "رضائی",
    rate: 5,
    avatar: "",
    date: "2025-03-13",
    description:
      "علی رضائی از خرید خود بسیار راضی است و تجربه‌ی خوبی داشته است. او از کیفیت محصول و سرعت ارسال کاملاً خوشنود است. به طور کلی، او این فروشگاه را به دوستانش نیز توصیه می‌کند و از سرویس دریافتی کاملاً راضی است.",
  },
  {
    firstName: "سارا",
    lastName: "احمدی",
    rate: 4,
    avatar: "",
    date: "2025-03-12",
    description:
      "سارا احمدی از خرید خود راضی است، اما چند نکته کوچک برای بهبود دارد. او کیفیت محصول را خوب ارزیابی کرده، اما به نظرش بسته‌بندی می‌توانست بهتر باشد. در کل، از تجربه خرید خود راضی است و باز هم خرید خواهد کرد.",
  },
  {
    firstName: "محمد",
    lastName: "حسینی",
    rate: 3,
    avatar: "",
    date: "2025-03-11",
    description:
      "محمد حسینی تجربه خوبی از خرید خود نداشته است. او از کیفیت محصول رضایت کمی داشته و ارسال آن کمی طول کشیده است. با این حال، انتظار داشت که خدمات بهتر و سریع‌تری دریافت کند. امیدوار است که در خریدهای بعدی بهبود یابد.",
  },
];

function useSectionObserver(sections: string[]) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5, // Adjust this value to control when the section is considered "active"
    };

    sections.forEach((section) => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(section);
          }
        });
      }, options);

      const target = document.getElementById(section);
      if (target) {
        observer.observe(target);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sections]);

  return activeSection;
}

interface IProductInfoProps {
  ratingStats: {
    ratings: {
      [key: number]: number;
    };
    totalRatings: number;
    averageRating: number;
  };
}

const ProductInfo: FC<IProductInfoProps> = ({ ratingStats }) => {
  const sections = ["specifications", "review", "comments"];
  const activeSection = useSectionObserver(sections);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full flex flex-col">
      <div className="w-full flex gap-20 sticky top-0 mt-6 lg:mt-[88px]">
        <Button
          onClick={() => scrollToSection("specifications")}
          style={{
            color:
              activeSection === "specifications" ? colors.secondary : "inherit",
            borderBottom:
              activeSection === "specifications"
                ? `2px solid ${colors.secondary}`
                : "none",
          }}
          className="bg-transparent font-medium rounded-none py-2 text-neutral-950"
        >
          مشخصات فنی
        </Button>

        <Button
          onClick={() => scrollToSection("review")}
          style={{
            color: activeSection === "review" ? colors.secondary : "inherit",
            borderBottom:
              activeSection === "review"
                ? `2px solid ${colors.secondary}`
                : "none",
          }}
          className="bg-transparent font-medium rounded-none py-2 text-neutral-950"
        >
          نقد و بررسی
        </Button>

        <Button
          onClick={() => scrollToSection("comments")}
          style={{
            color: activeSection === "comments" ? colors.secondary : "inherit",
            borderBottom:
              activeSection === "comments"
                ? `2px solid ${colors.secondary}`
                : "none",
          }}
          className="bg-transparent font-medium rounded-none py-2 text-neutral-950"
        >
          دیدگاه کاربران
        </Button>
      </div>

      <div id="specifications" className="mt-8 flex flex-col gap-4">
        <div className="w-full flex items-center gap-3">
          <div
            style={{ backgroundColor: colors.primary }}
            className="w-3 h-3 rounded-full"
          ></div>
          <h2 className="text-lg font-medium">مشخصات فنی</h2>
        </div>
        <div className="w-full flex flex-col gap-3">
          {specifications.map((item, idx) => (
            <div
              key={idx}
              className="w-full py-2 px-3 lg:px-5 lg:py-4 flex flex-col gap-2 bg-neutral-50 rounded-lg"
            >
              <p className="text-sm lg:text-base font-normal text-neutral-950">
                {item.name} :
              </p>
              <p className="text-xs lg:text-base  text-neutral-500 font-normal">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
      <hr className="h-[1px] bg-neutral-200 mt-4" />
      <div id="review" className="mt-5 lg:mt-8">
        <div className="w-full flex items-center gap-3">
          <div
            style={{ backgroundColor: colors.primary }}
            className="w-3 h-3 rounded-full"
          ></div>
          <h2 className="text-lg font-medium">نقد و بررسی</h2>
        </div>
        <ProductReview data={review} />
      </div>
      <hr className="h-[1px] bg-neutral-200 mt-4" />
      <div id="comments" className="mt-5 lg:mt-8">
        <div className="w-full flex items-center gap-3">
          <div
            style={{ backgroundColor: colors.primary }}
            className="w-3 h-3 rounded-full"
          ></div>
          <h2 className="text-lg font-medium">دیدگاه کاربران</h2>
        </div>
        <div className="mt-8 flex flex-col-reverse lg:flex-row items-start gap-5">
          <UserCommentCard data={comments} />
          <ReviewSummary ratingStats={ratingStats} />
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
