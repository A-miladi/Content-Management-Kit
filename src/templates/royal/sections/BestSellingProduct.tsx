"use client";
import Button from "@/components/ui/Button";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { colors } from "@/store/settings";
import { useRef, useState } from "react";
import productOne from "../assets/image/productOne.jpeg";
import productTwo from "../assets/image/productTwo.png";
import ProductCard from "../components/ProductCard";

const mockData = [
  {
    image: productOne,
    title: "تینت لب Miss Swiss ",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000",
    percent: "6",
  },
  {
    image: productTwo,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "10",
  },
  {
    image: productOne,
    title: "گوشی  اپل مدل iPhone 13 ",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685,000 ",
    percent: "3",
  },
  {
    image: productTwo,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "15",
  },
  {
    image: productOne,
    title: "گوشی  اپل مدل iPhone 13 ",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
  {
    image: productTwo,
    title: "تینت لب Miss Swiss Pro",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
  {
    image: productOne,
    title: "گوشی سامسونگ Galaxy S24",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
  {
    image: productTwo,
    title: "تینت لب Miss Swiss Pro",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
  {
    image: productOne,
    title: "گوشی سامسونگ Galaxy S24",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
  {
    image: productTwo,
    title: "تینت لب Miss Swiss Pro",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
  {
    image: productOne,
    title: "گوشی سامسونگ Galaxy S24",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
  },
];
function BEST_SELLING_PRODUCT() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const startDrag = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const onDrag = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.clientX;
    const walk = (x - startX) * 3; // Adjust speed
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDrag = () => {
    setIsDragging(false);
  };

  const scrollNext = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft += 400;
  };

  const scrollPrev = () => {
    if (sliderRef.current) sliderRef.current.scrollLeft -= 400;
  };

  return (
    <>
      {/* title section */}
      <div className="w-full max-w-[1225px] m-auto px-5 xl:px-0 flex justify-between ">
        <h3
          style={{ color: colors.textColor }}
          className="font-bold text-sm lg:text-[24px]"
        >
          پرفروش ترین محصولات
        </h3>
        <Button className="bg-transparent text-[#585858] text-sm lg:text-2xl font-normal lg:font-medium">
          مشاهده ‌همه
          <ArrowDown color="currentColor" className=" rotate-90" size={20} />
        </Button>
      </div>

      <div className="w-full flex items-center justify-center relative my-10 lg:mb-[80px]">
        <div
          style={{ backgroundColor: colors.backgroundOpacity }}
          className="w-full h-[174px] absolute -z-50 "
        ></div>
        <div className="w-full max-w-[1225px]  px-5 xl:px-0 flex flex-col items-center ">
     

          {/* Slider */}
          <div
            ref={sliderRef}
            onMouseDown={startDrag}
            onMouseMove={onDrag}
            onMouseLeave={stopDrag}
            onMouseUp={stopDrag}
            className={`w-full overflow-x-scroll flex items-center py-4 gap-2 scroll-smooth select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              whiteSpace: "nowrap",
            }}
          >
            {mockData.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-2"
              >
                <ProductCard
                  image={item.image}
                  title={item.title}
                  description={item.description}
                  percentDiscount={item.percent}
                  price={item.price}
                  discount={item.discount}
                />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="md:flex absolute top-1/2 hidden w-[81%] justify-between z-20">
            <button
              className="w-10 h-10 -rotate-90 flex items-center justify-center bg-white border shadow-lg rounded-full"
              onClick={scrollNext}
            >
              <ArrowDown color="black" size={22} />
            </button>
            <button
              className="w-10 h-10 rotate-90 flex items-center justify-center bg-white border shadow-lg rounded-full"
              onClick={scrollPrev}
            >
              <ArrowDown color="black" size={22} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default BEST_SELLING_PRODUCT;
